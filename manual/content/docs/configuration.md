---
title: Settings and displays
weight: 30
prev: install-on-a-phone
next: system-services
---

Denial Settings is a Wayland application of its own, built with GPUI and drawn
with Vulkan. Desktops and phones run the same program. It sends typed requests
over the private control socket; `deniald` validates hardware and persistent
state and remains the sole authority that writes configuration. Most changes
apply to the running session.

**Search settings** at the top of the list finds a page or a single setting by
name.

## Settings pages

| Page | What it controls |
| --- | --- |
| Wi-Fi | State, scanning, connections, and saved passwords |
| Mobile network | Mobile data, preferred network, and the SIM cards |
| Bluetooth | Adapter state, discovery, pairing, trust, and connected devices |
| Display | Brightness, dark or light appearance, screen timeout, app size, night light, and always-on display; on a phone also the [home screen and gesture pills](../mobile-and-tablets/#settings-for-a-phone) |
| Display configuration | Primary display, arrangement, resolution, refresh rate, scale, rotation, variable refresh rate, and colour profile; Input Deck, which turns a touch display into a keyboard and touchpad for the other displays |
| Colour | White balance, saturation, contrast, and look tables, for the whole screen or for one application |
| Shortcuts | Compositor actions, applications, programs, shell commands, and touchpad gestures |
| Physical input | Keyboard layouts and repeat, mouse, and touchpad |
| Desktop layout | Stacking, dwindle, or scrolling windows; snapping to screen edges; monitor-local workspaces; system bar; clipboard tray; and spacing |
| Desktop overlays | Launcher, dashboard, notification, and system HUD placement and size |
| Monitor | On a phone with a monitor plugged in: the monitor's scale, windows, and wallpaper, and whether the phone's own screen stays on |
| Sound and vibration | Volumes, ringtone and other tones, and vibration, the keyboard's too |
| Notifications | Do not disturb, lock-screen previews, waking the screen, and UnifiedPush |
| Power | Idle lock; display-off and sleep timeouts, separate on battery; suspend mode; and the power button |
| Battery | Level and health; where the hardware can, a charge limit and bypass charging, which runs the device from the charger and leaves the battery alone |
| Lights | The colours of the device's own lights, and whether they go dark with the screen |
| Storage | Used and free space, and what uses it |
| You | Account name, display name, and profile photo |
| Wallpaper and style | Wallpaper, accent, application theming, glass and blur, windows, cursor theme and size, motion, and lock-screen look |
| Lock screen and security | Lock PIN, fingerprints, the lock delay, always-on display, and the lock screen's shortcuts |
| Privacy | Camera, microphone, and password letters; shown, but not available yet |
| Location | GPS, Wi-Fi location, and the applications that may use your location |
| Application environment | Variables for every application Denial launches, or for one |
| Permissions | Ask, always allow, or never allow applications that request Denial's keyboard shortcuts |
| Remote control | Automation protocols and the applications that may control the desktop |
| Apps | Installed applications and default applications |
| Android (Droidloom) | Android applications, through [Droidloom](../droidloom/) |
| Language and keyboard | Shell and Settings language, and the [on-screen keyboard](../mobile-and-tablets/#on-screen-keyboard): layouts, suggestions, corrections, and size |
| Date and time | Time and time zone, 24-hour clock, country, temperature unit, and weather |
| Plugins | The options of the plugins you run; with `denial-plugin-manager`, also which plugins your desktop is built from |
| Developer | Flutter shell workspace, builds, and recovery; shown when there is something to develop with |
| About Denial | Support and credits |
| About phone | Name, model, and versions |

Wi-Fi, Mobile network, Bluetooth, Monitor, Lights, Plugins, and Developer are
listed only where their hardware or software is present. Within a page, too,
Settings leaves out what your device cannot do. **Hotspot** is listed but
faint: it does not work yet.

Preferences live in:

```text
$XDG_CONFIG_HOME/denial/settings.json
```

or `~/.config/denial/settings.json` when `XDG_CONFIG_HOME` is unset. The file
is versioned, migrated, and atomically replaced with mode `0600` by `deniald`.
It holds only what differs from the defaults, so a setting you never changed
follows Denial's default. An administrator can give everyone other defaults in
`/etc/xdg/denial/settings.json`, which takes the same keys.

Settings is the easier way to change it. When you edit the file by hand, a
valid change applies as soon as you save it. Denial ignores an invalid one and
keeps the settings in use, but saves no further changes until the file is
valid again.

Keyboard and shortcut candidates are compiled or validated before they become
live. A failed update leaves both the active state and saved file unchanged.
Shortcut bindings are stored separately in
`~/.config/denial/shortcuts.json` and are migrated as defaults evolve.

## Live display configuration

Open **Settings → Display configuration** to:

- drag monitors into logical desktop positions;
- select the primary display, or let Denial choose the enabled output with the
  highest refresh rate;
- select resolution and refresh rate;
- set the scale, from 25% to 800%, including fractional values;
- rotate a display by 90°, 180°, or 270°; and
- enable the variable refresh rate when the connector supports adaptive sync.

Brightness is on the **Display** page, through the kernel backlight or DDC/CI.

Denial submits the complete output state as one transaction, validates it with
DRM/KMS before replacing live state, and asks whether to keep it.
Choose **Keep** within fifteen seconds to persist it. Otherwise the previous
configuration is restored automatically.
Failed renderer replacement or modesetting also returns to the retained
working output and Flutter resources.

Display changes are persisted to:

```text
$XDG_CONFIG_HOME/denial/outputs.conf
```

The packaged template is copied on first login and an existing user file is
never replaced. Settings rewrites only its connector directives and preserves
unrelated comments and shell-layout entries.

### Manual output file

With no connector entries, Denial discovers displays, arranges them from left
to right, and selects the fastest mode at each native resolution. Inspect the
authoritative live state with:

```sh
denialctl outputs
```

A manual layout can contain:

```ini
primary=eDP-1
eDP-1=0,0
mode=eDP-1,2560,1600,120000
scale=eDP-1,1.5
DP-1=1707,0
mode=DP-1,3840,2160,144000
transform=DP-1,90
vrr=DP-1
disabled=HDMI-A-1
system_bar=top,32,eDP-1+DP-1
maximize_padding=10
```

| Entry | Meaning |
| --- | --- |
| `NAME=X,Y` | Place an output in logical desktop coordinates |
| `NAME=X,Y,HZ` | Legacy shorthand that also requests refresh at native resolution |
| `primary=NAME` | Choose the primary display |
| `mode=NAME,WIDTH,HEIGHT,MILLIHZ` | Select an exact mode; small refresh values are accepted as hertz |
| `scale=NAME,SCALE` | Set fractional or integer scale |
| `transform=NAME,VALUE` | Use `normal`, `90`, `180`, `270`, or a `flipped-*` variant |
| `vrr=NAME` | Enable variable refresh rate |
| `disabled=NAME` | Keep a connected output outside the KMS and Wayland topology |
| `system_bar=EDGE,SIZE[,OUTPUTS]` | Place the bar; join several outputs with `+` |
| `system_bar=hidden` | Hide the system bar |
| `maximize_padding=PIXELS` | Reserve space around maximized windows |

Prefer the transactional Settings UI. If manual edits prevent a usable login,
follow [Recover an output layout](/docs/control-and-recovery/#recover-an-output-layout).

When Phonewave's `steinerd` or `iio-sensor-proxy` exposes an accelerometer,
Denial can automatically
rotate built-in `DSI-*`, `eDP-*`, and `LVDS-*` panels. The configured transform
describes the fixed mounting orientation; sensor rotation is temporary and is
not written to `outputs.conf`.

### Display scaling

Coordinates and window geometry stay logical. Flutter renders each output at
its physical target resolution, while fractional-scale-aware Wayland clients
receive the exact preferred scale for their current output. Older clients
receive the next integer buffer scale and are downsampled.

Xwayland uses one density for the session because a single X server cannot
give each X11 window a different coordinate scale. Denial now uses the exact
fractional desktop density by default, so DPI-aware X11 applications can render
directly at 125% or 150%. For an application stack that cannot handle
fractional X11 DPI, select the former integer-upscale policy in
`/etc/denial/session.conf` and restart the session:

```ini
DENIAL_XWAYLAND_SCALE_MODE=integer
```

Accepted values are `fractional` and `integer`.

## Appearance and application themes

The colour-scheme preference, **Settings → Display → Appearance**, changes
Denial's complete semantic palette. The resolved scheme and accent are also
published through the standard desktop Settings portal, so portal-aware
applications can follow the shell. **No preference** keeps Denial's dark
fallback while allowing applications to make their own choice.

The launcher defaults Qt applications to the portal-backed theme provider:

```text
QT_QPA_PLATFORMTHEME=xdgdesktopportal
```

An inherited value or an explicit entry in `/etc/denial/session.conf` wins.
Denial does not rewrite KDE configuration or force a widget style.

Cursor selection follows the XCursor theme search path. **Wallpaper and style**
can choose
an imported theme and its physical size; animated cursors and client-provided
Wayland cursor surfaces retain their own hotspot and frame timing.

## Application environment and autostart

**Settings → Application environment** defines literal variables for all processes
launched by Denial and optional deltas keyed by desktop-file ID. A rule can set
a value, preserve an empty string, or hide an inherited variable. Changes
affect subsequent launcher and shortcut starts without restarting Denial.

Application targets keep their desktop-file identity and receive both default
and per-application rules. Raw Program and Shell command targets receive only
the defaults. These rules do not modify `deniald`, D-Bus activation, systemd
services, or XDG autostart entries.

On systemd-managed sessions, Denial starts the standard
`xdg-desktop-autostart.target` only after the compositor and initial outputs
are ready. Entries can use `OnlyShowIn=Denial;`. On systems without a systemd
user manager, use that system's session-service mechanism; Denial does not run
a second autostart implementation.

## Machine-level overrides

Administrator overrides belong in:

```text
/etc/denial/session.conf
```

The launcher normally chooses the connected boot GPU, and Denial renders on the
GPU that drives the displays. On a machine with two GPUs, such as a laptop with
a dedicated one, you can keep display control on one device and render on the
other. Every frame then crosses between the GPUs and the dedicated GPU stays
awake, so it usually costs more power than it saves:

```ini
DENIAL_DRM_DEVICE=/dev/dri/card0
DENIAL_RENDER_DEVICE=/dev/dri/renderD128
```

The file can also override the Flutter bundle, output-config path, Qt platform
theme, Xwayland scale mode, shell profile, native logging, and Denial's polkit
agent. Canonical Denial variables use the `DENIAL_*` prefix. Older `DENIA_*`
spellings remain temporary compatibility aliases, and `DENIAL_*` wins when both
exist.
