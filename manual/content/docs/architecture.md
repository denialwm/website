---
title: Architecture
weight: 70
prev: control-and-recovery
next: development
---

Flutter is not a client window or an overlay in Denial. The engine is embedded
through its native Embedder API, and the AOT-compiled Dart shell runs inside
`deniald`. Rust and Flutter cooperate on one logical desktop scene while
native resources remain on the Rust side.

## Runtime boundaries

Rust, Smithay, and the in-tree Volition presenter own:

- the Wayland display, protocol state, Xwayland, and client buffers;
- input devices, focus, grabs, native shortcuts, text input, and tablet events;
- display validation, DRM devices, GBM/EGL resources, atomic KMS presentation,
  and page flips;
- persistent settings, display/session authority, native audio and brightness
  controls, and native resource lifetimes.

The embedded Dart shell owns:

- window layout and visible desktop policy;
- the launcher, dashboard, overview, bar, shade, notifications, and lock
  screen;
- animation, gesture behaviour, and shell interaction regions;
- desktop service clients for networking, Bluetooth, media, battery, and power
  profiles;
- composition of application textures and shell UI into the desktop scene.

`denial-settings` (and Welcome) is a separate native GPUI Wayland application
drawn with Vulkan (`org.denialwm.Settings` and `org.denialwm.Welcome`), shared
across desktops and phones. It communicates with `deniald` over the versioned
control socket, so its rendering work is isolated from the embedded shell and
the compositor remains authoritative for validation and persistence.
`denial-portal` exposes the committed colour scheme, accent, and access prompts
through the standard desktop portals.

## Stagecraft and the frame path

Stagecraft is how Denial renders. On Vulkan, Denial skips Impeller completely:
Flutter runs the Dart widget tree, layout, gestures, and animations, and hands
an ordered scene of direct-draw operations, external textures, and material
cuts straight to `denial-stagecraft` inside `deniald`. Stagecraft renders the
shell UI, zero-copy client windows, blur, real glass, and 10-bit color grading
in a single Vulkan pass. Shells and plugins stay plain Flutter and need no
Stagecraft-specific code.

```text
Wayland / Xwayland clients ──> native DMA-BUFs ───┐
                                                  ├──> denial-stagecraft (Vulkan) ──> output pool ──> Volition / atomic KMS
Flutter / Dart shell ──> direct-draw ops & cuts ──┘       (Impeller skipped)                               ▲
                                                                                                           │
Opaque fullscreen client ────────────────────── direct scanout (primary plane) ────────────────────────────┘
```

Stagecraft has two halves:

- **Scene staging (Flutter fork):** during preroll, the layer tree emits direct
  draw records (shapes, rounded rects, paths, clips, text glyph atlases, and
  images) alongside **cuts** at client windows (`WindowSurfaceLayer`), backdrop
  blur/glass (`BackdropFilterLayer`), and external textures (`TextureLayer`).
  External client buffers and video wallpapers are never rasterized into shell
  surfaces.
- **Direct-draw Vulkan renderer (`denial-stagecraft`):** executes the staged
  display list directly on Vulkan with zero-SSBO fast paths, occlusion culling,
  hardware clear folding, 37-tap blur, cached frosts, real glass refraction,
  zero-copy client DMA-BUF sampling, and 10-bit EDID gamut conversion or 3D
  `.cube` LUTs in one submission with explicit `IN_FENCE_FD` synchronization.
  Impeller is skipped on Vulkan; only where Vulkan cannot open the GPU does
  Denial fall back to Impeller GLES.

For an interactive walkthrough of the 5-tier bypass ladder, the 34 shader
programs, `kFeatures` pipeline specialization, and the fused LDS compute frost
pass, see the **[Stagecraft architecture schema](https://denialwm.org/stagecraft/)**.

Each output owns a rotating pool at that connector's physical mode size (three
buffers, or four when rendering ahead). A buffer is never rendered into while
KMS still owns it. When a screenshot or whole-desktop screencopy needs one
unified image, Denial composes the outputs on demand rather than keeping a
shared scanout atlas.

## Direct scanout and display planes

When a focused fullscreen client's buffer is opaque, covers an entire output,
and has no software cursor above it, Denial bypasses composition and places the
client's DMA-BUF directly on the display's KMS primary plane. It switches to
direct scanout after the driver accepts the arrangement in an atomic test commit
and the arrangement holds steady for half a second.

- Shell elements drawn above fullscreen content, such as the mobile gesture
  handle, go into a transparent buffer on a hardware overlay plane.
- YCbCr video (such as video wallpapers) as well as scaled or pre-rotated
  buffers can scan out directly when the display hardware accepts them.
- Screen captures, screenshots, and screen wakes automatically receive composed
  frames. If a display driver refuses an arrangement, Denial composes that
  buffer cleanly; eight consecutive refusals disable direct scanout for the rest
  of the session. Set `DENIAL_PLANES=observe` or `off` to force composition.

## Independent output clocks

KMS page flips are the frame clocks. Each output can request and present a
successor on its own refresh timeline; a slow or exhausted pool applies
backpressure to that output instead of inventing a global raster lock.
External-texture changes are tracked by output membership, and Flutter only
renders outputs authorized for the current transaction.

Hotplug does not define the lifetime of the Wayland session. If every output
disconnects, clients and compositor state remain alive; reconnecting an output
rebuilds the display path and makes the session visible again.

Partial damage is preserved separately for each rotating buffer. Wayland
frame callbacks and presentation feedback follow the output that actually
displayed the surface. Screen capture also advances from the selected output's
real frame cycle rather than spinning the event loop.

## Logical coordinates and scaling

Desktop, output, window, input, and structured cursor coordinates stay
logical. Flutter receives one logical desktop at the largest active output
scale, while each output projection maps its logical rectangle into that
connector's native pixel size and transform. Lower-scale outputs are sampled
into their own physical targets; Denial does not upscale a finished
desktop-wide scanout image.

Native Wayland surfaces receive the exact preferred fractional scale for the
output that owns them. Xwayland uses one session-wide scale based on the
largest active output because one X server cannot independently scale windows
per monitor. Exact fractional scaling is the default; setting
`DENIAL_XWAYLAND_SCALE_MODE=integer` rounds that session scale upward for
applications that behave better with the compatibility mode.

Cursor size is defined in physical pixels. Client-provided Wayland and X11
cursor surfaces, output transforms, fractional scaling, and cursor frame
callbacks are translated at the native boundary before Flutter paints the
software cursor.

## Impeller at the compositor boundary

Denial's Flutter engine is a Slimpeller build: Skia's Ganesh and Graphite
renderers are not compiled in. Where Vulkan cannot open the GPU, it runs
Impeller GLES. For that path the locked Flutter fork integrates Impeller with
compositor-owned output backing stores rather than a window supplied by another
desktop. It handles exact FBO selection, frames with no available target,
existing-buffer damage, external texture lifetime, native fences, packed
depth/stencil storage, and desktop backdrop effects.

## Input and surface ownership

Physical events enter through Smithay's libinput backend. Rust first resolves
native shortcuts, pointer constraints, focus, move/resize grabs, and the
Wayland surface tree. Dart publishes bounded shell hit regions and window
content rectangles, allowing native routing to decide whether an event belongs
to shell UI or an application without transferring native handles.

The protocol covers relative and absolute pointer input, touch, keyboard and
text-input state, the built-in keyboard and external input-method path, client
cursor surfaces, output membership, surface transforms, alpha modifiers, and
tablet-v2 data. Direct-touch window gestures are recognized at the native
surface boundary, so they continue to work even when an application does not
understand Denial shell gestures.

## Protocols and trust

The compositor and embedded shell communicate through a bounded, versioned
FlatBuffers protocol. Dart receives immutable metadata and numeric resource
identities; it does not own file descriptors, Wayland objects, EGL images, or
KMS buffers, and embedded Dart never starts helper processes. Flutter
publishes validated actions and interaction geometry back to Rust.

External clients use a separate versioned Unix control socket. The compositor
validates requests, checks document revisions to prevent lost settings
updates, and queues accepted work on its event loop. Live display changes are
native transactions: the previous DRM and Flutter state remains available for
the fifteen-second confirmation rollback.

## Bundle compatibility and custom shells

`deniald`, its Flutter engine, and its compiled shell are one tested
generation. A replacement bundle must match the native protocol and engine
ABI.

The shell is composed from plugins. The reference desktop, top bar, launcher,
and clock are first-party plugins built against the public `denial_sdk` and
`denial_flutter_sdk` libraries, the same ones available to external plugins.
A complete alternative shell is a plugin implementing `ShellApplication` and
owns its whole UI tree; native Wayland ownership, resource lifetimes,
authentication enforcement, and recovery stay in Rust. Any shell is still
trusted session code with access to every native capability exposed to the
official shell. Keep `denialctl ui restore` available while developing one.

Each physical scanout target is limited to 16,384 pixels on either axis, and
the aggregate allocation for all active output pools is limited to 1 GiB.
Unsupported modes fail explicitly instead of being silently cropped.
