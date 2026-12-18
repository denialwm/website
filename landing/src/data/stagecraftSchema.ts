import type { Locale } from "../i18n/utils";

export type TierId = "all" | "0" | "1" | "2" | "3" | "4";

export interface TierSpec {
  id: TierId;
  button: string;
  badge: string;
  trigger: string;
  awake: string;
  asleep: string;
  cost: string;
}

export type NodeId =
  | "flutter_shell"
  | "wayland_clients"
  | "egl_lazy"
  | "visibility_fb"
  | "layered_cutter"
  | "impeller_queue"
  | "retained_cache"
  | "occlusion_cull"
  | "geom_opts"
  | "frost_planner"
  | "lds_frost"
  | "shader_arsenal"
  | "pso_ledger"
  | "one_submit"
  | "rotation_pass"
  | "kms_planes";

export interface NodeSpec {
  id: NodeId;
  stage: string;
  title: string;
  badge: string;
  svgTitle: string;
  svgLines: string[];
  svgFoot: string;
  why: string;
  bullets: string[];
  files: string[];
  tiers: string;
}

export interface ShaderGroupSpec {
  title: string;
  accent: "violet" | "ice" | "emerald" | "amber";
  desc: string;
  items: string[];
}

export interface FeatureBitSpec {
  bit: number;
  name: string;
  desc: string;
  cost: number;
}

export interface MathTrickSpec {
  title: string;
  source: string;
  copy: string;
}

export interface StagecraftSchemaData {
  tabs: {
    architecture: string;
    shaders: string;
    frost: string;
  };
  ladder: {
    heading: string;
    intro: string;
    labels: {
      trigger: string;
      awake: string;
      asleep: string;
      cost: string;
    };
  };
  diagram: {
    heading: string;
    aria: string;
    legend: {
      shell: string;
      compiler: string;
      vulkan: string;
      kms: string;
    };
    columns: [string, string, string, string, string];
    tier0Banner: string;
  };
  inspector: {
    whyHeading: string;
    mechanicsHeading: string;
    filesHeading: string;
    activeTiersLabel: string;
  };
  tiers: Record<TierId, TierSpec>;
  tierOrder: TierId[];
  nodes: Record<NodeId, NodeSpec>;
  shaders: {
    heading: string;
    intro: string;
    groups: ShaderGroupSpec[];
    psoHeading: string;
    psoIntro: string;
    unionLabel: string;
    composeKeyLabel: string;
    glassKeyLabel: string;
    windowGlassKeyLabel: string;
    complexityLabel: string;
    complexityLevels: {
      low: { label: string; note: string };
      mid: { label: string; note: string };
      high: { label: string; note: string };
    };
    warmBootTitle: string;
    warmBootBody: string;
    featureBits: FeatureBitSpec[];
  };
  frost: {
    heading: string;
    intro: string;
    savingsBadge: string;
    fallbackTitle: string;
    fallbackBadge: string;
    fallbackSteps: [string, string, string, string];
    fallbackCopy: string;
    fusedTitle: string;
    fusedBadge: string;
    fusedStages: [
      { title: string; code: string; copy: string },
      { title: string; code: string; copy: string },
      { title: string; code: string; copy: string },
    ];
    tricksHeading: string;
    tricksIntro: string;
    tricks: MathTrickSpec[];
  };
}

const enSchema: StagecraftSchemaData = {
  tabs: {
    architecture: "1. Pipeline & 5-Tier Bypass",
    shaders: "2. 34-Shader Matrix & kFeatures PSOs",
    frost: "3. Fused LDS Frost & GPU Math",
  },
  ladder: {
    heading: "The 5-tier bypass ladder",
    intro: "Click a tier to watch Stagecraft drop to the cheapest path that reproduces the exact composed pixels while putting unneeded subsystems to sleep.",
    labels: {
      trigger: "Trigger",
      awake: "Awake pipeline",
      asleep: "Sleeping / bypassed",
      cost: "Cost profile",
    },
  },
  diagram: {
    heading: "Interactive system schematic (click any block to inspect)",
    aria: "Interactive Stagecraft architecture schematic across producers, engine stage, scene compiler, Vulkan GPU engine, and atomic KMS output.",
    legend: {
      shell: "Shell / Engine",
      compiler: "Scene Compiler",
      vulkan: "Vulkan GPU",
      kms: "Zero-Copy / KMS",
    },
    columns: [
      "1. PRODUCERS",
      "2. ENGINE & STAGE",
      "3. SCENE COMPILER",
      "4. VULKAN ENGINE",
      "5. OUTPUT / KMS",
    ],
    tier0Banner: "TIER 0 EXPRESSWAY: 0% FLUTTER · 0% VULKAN · 0% EGL",
  },
  inspector: {
    whyHeading: "Why it matters",
    mechanicsHeading: "Exact engineering mechanics",
    filesHeading: "Source files",
    activeTiersLabel: "Active in tiers:",
  },
  tierOrder: ["all", "0", "1", "2", "3", "4"],
  tiers: {
    all: {
      id: "all",
      button: "Full System Map",
      badge: "All 5 Tiers",
      trigger: "Complete Stagecraft architecture across desktop and mobile",
      awake: "All 16 subsystems + occlusion feedback & VRAM ledger",
      asleep: "Pick Tiers 0 to 4 to inspect which layers stay asleep",
      cost: "0% GPU (Tier 0) up to 1 VkSubmit (Tier 3)",
    },
    "0": {
      id: "0",
      button: "Tier 0: Zero-Engine Scanout",
      badge: "TIER 0 · DIRECT SCANOUT",
      trigger: "Opaque fullscreen game or video (RGB or YCbCr) settled for 500 ms with clean shell",
      awake: "Wayland DMA-BUF -> Zero-Engine Bypass -> KMS Atomic Plane Flip (IN_FENCE_FD)",
      asleep: "Dart UI, Flutter Engine, Impeller, Stagecraft Vulkan Shaders, EGL",
      cost: "0 composition passes, 0 Flutter wakeups, hardware plane scaling",
    },
    "1": {
      id: "1",
      button: "Tier 1: Retained Scene Replay",
      badge: "TIER 1 · RETAINED REPLAY",
      trigger: "Client window or video updates under still shell chrome or live frosted glass",
      awake: "Client buffers -> replay_retained -> Frost Planner -> Vulkan GPU -> 1 Submit",
      asleep: "Dart UI, Flutter Engine, Impeller, EGL (0 Flutter wakeups)",
      cost: "Rebinds fresh DMA-BUF/SHM handles in Vulkan + updates overlapping frosts only",
    },
    "2": {
      id: "2",
      button: "Tier 2: Engine Recompose",
      badge: "TIER 2 · RECOMPOSE",
      trigger: "4+ consecutive texture-only frames on an unchanged Flutter layer tree",
      awake: "Engine diffs retained damage -> Occlusion & Frost Planner -> Vulkan 1-Submit",
      asleep: "Dart build/layout, Layer Preroll & Paint, slice rasterization",
      cost: "100% slice reuse, retained scene diff only",
    },
    "3": {
      id: "3",
      button: "Tier 3: Layered + Direct-Draw",
      badge: "TIER 3 · DIRECT VULKAN",
      trigger: "Shell animating (shade, overview, notifications, liquid glass, text)",
      awake: "Flutter Cuts -> Direct-Draw Bypass + Shared-Queue Slices -> Compiler -> Vulkan",
      asleep: "EGL context (never created on pure Vulkan), unchanged slices, occluded apps",
      cost: "Shapes, paths, glyphs & images skip Impeller; bindless batches; 1 VkSubmit",
    },
    "4": {
      id: "4",
      button: "Tier 4: Rotation & Fallback",
      badge: "TIER 4 · HYBRID SAFETY NET",
      trigger: "Screen orientation turn or an exotic client format needing GLES conversion",
      awake: "LazySharedEglContext / convert.rs + Android-style RotationPass (snapshot + live)",
      asleep: "Never drops a frame or crashes; logs copy warnings if a client forces a copy",
      cost: "Graceful fallback synchronized with explicit sync_file fences",
    },
  },
  nodes: {
    flutter_shell: {
      id: "flutter_shell",
      stage: "STAGE 1 · PRODUCERS",
      title: "Plain Flutter Shell (Zero Glue)",
      badge: "Dart / UI",
      svgTitle: "Plain Flutter Shell",
      svgLines: ["WindowPlane, Glass,", "Texture, regular Dart"],
      svgFoot: "Zero shell glue needed",
      why: "Denial's desktop and mobile shell stays 100% idiomatic Flutter. Shell authors and plugins write ordinary widgets without touching Vulkan or custom compositor protocols.",
      bullets: [
        "WindowSurfaceLayer, BackdropFilterLayer, and TextureLayer automatically become cuts inside the Flutter fork on Denial output views.",
        "Repaint boundaries and composited TransformLayers move and scale overview cards without re-recording paragraphs or scene roots.",
        "Group-opacity compatible single-glyph text avoids offscreen saveLayers when fading labels.",
      ],
      files: ["docs/STAGECRAFT.md", "dart_shell/", "denial-plugins/"],
      tiers: "Tier 2 (diff only), Tier 3, Tier 4 (asleep in Tiers 0 & 1)",
    },
    wayland_clients: {
      id: "wayland_clients",
      stage: "STAGE 1 · PRODUCERS",
      title: "Zero-Copy Wayland Clients",
      badge: "DMA-BUF / SHM",
      svgTitle: "Wayland Clients",
      svgLines: ["UBWC/AFBC DMA-BUF,", "YCbCr, MappedShmPool,", "multi-layer subsurfaces"],
      svgFoot: "Zero-copy by rule",
      why: "Stagecraft enforces zero copy as a strict rule: compressed client DMA-BUFs and YCbCr video frames are sampled directly in GENERAL layout with FOREIGN queue ownership acquired and released in one submission.",
      bullets: [
        "Multi-layer native subsurfaces draw directly via ComposeLayered / WindowGlassLayered instead of merging into an intermediate copy.",
        "MappedShmPool snapshots CPU SHM clients into immutable GPU-importable GBM DMA-BUFs under a bounded atomic byte budget.",
        "SHM buffers are released immediately after copy so clients reuse pools instead of allocating new ones every repaint.",
      ],
      files: ["stagecraft/src/client_buffer.rs", "stagecraft/src/mapped_shm.rs", "stagecraft/src/native_window.rs"],
      tiers: "All Tiers (0, 1, 2, 3, 4)",
    },
    egl_lazy: {
      id: "egl_lazy",
      stage: "STAGE 1 · PRODUCERS",
      title: "Zero-EGL Startup & Lazy Fallback",
      badge: "Fallback",
      svgTitle: "Lazy EGL / Convert",
      svgLines: ["Deferred eglCreateContext"],
      svgFoot: "Zero EGL on pure Vk",
      why: "On pure Stagecraft Vulkan sessions, deniald defers eglCreateContext via LazySharedEglContext. EGL never initializes unless an exotic client format requires GLES conversion.",
      bullets: [
        "Native Vulkan color grading (9 EOTFs + 3D LUTs) removes GLES conversion copies for HDR and color-managed clients.",
        "convert.rs keeps up to 2 spare targets per texture and synchronizes cross-API reads with explicit sync_file fences.",
        "Where a GPU cannot open Vulkan at all, Denial cleanly runs Impeller GLES end to end.",
      ],
      files: ["stagecraft/src/convert.rs", "compositor/kms/src/egl_context.rs"],
      tiers: "Tier 4 fallback only (never wakes on Tiers 0 to 3)",
    },
    visibility_fb: {
      id: "visibility_fb",
      stage: "STAGE 1 · FEEDBACK LOOP",
      title: "Occlusion-Driven 1 Hz Client Throttling",
      badge: "Power Saver",
      svgTitle: "Occlusion Feedback",
      svgLines: ["Hidden apps throttled"],
      svgFoot: "144 Hz -> 1 Hz callbacks",
      why: "When Stagecraft proves a client window is completely buried under opaque draws on every output, it feeds that visibility set back to Wayland so hidden apps stop burning CPU and GPU every vblank.",
      bullets: [
        "client_visibility.rs tracks shown and hidden texture IDs per view with a lock-free atomic generation counter.",
        "Fully occluded Wayland surfaces receive 1 frame callback per second instead of full display refresh.",
        "Multi-monitor aware: a window covered on one display but visible on another keeps its full frame rate.",
      ],
      files: ["stagecraft/src/client_visibility.rs"],
      tiers: "Tiers 1, 2, 3",
    },
    layered_cutter: {
      id: "layered_cutter",
      stage: "STAGE 2 · ENGINE & STAGE",
      title: "Flutter Fork Layered Mode & Direct Bypass",
      badge: "Engine C++",
      svgTitle: "Layered Mode Cutter",
      svgLines: ["Cuts at glass, windows,", "textures & boundaries.", "Emits ENTRY_DIRECT", "+ DenialRecompose"],
      svgFoot: "Skips Preroll & Paint",
      why: "Instead of re-rasterizing the whole output whenever one region changes, the Flutter fork cuts each frame in paint order into direct GPU primitives, material cuts, external textures, and cached slices.",
      bullets: [
        "ENTRY_DIRECT skips Impeller rasterization completely for shapes, rounded rects, gradients, blurred RRect shadows, polygon paths, images, and text glyphs.",
        "After 4 static texture-only frames, DenialRecompose skips Preroll and Paint completely, diffing retained metadata for frame damage.",
        "Slices blit only disjoint paint-region rects (at most 32 rects covering <= 75% area) so hollow decorations like window shadows never overdraw centers.",
      ],
      files: ["flutter-fork: flow/embedded_views.h", "flutter-fork: embedder_external_view_embedder.cc", "compositor/flutter-engine/src/scene.rs"],
      tiers: "Tier 2 (recompose), Tier 3 (build), Tier 4 (asleep in Tiers 0 & 1)",
    },
    impeller_queue: {
      id: "impeller_queue",
      stage: "STAGE 2 · ENGINE & STAGE",
      title: "Shared-Queue Fallback Slices & 96 MiB SlicePool",
      badge: "Zero Export",
      svgTitle: "Shared-Queue Slices",
      svgLines: ["Same VkDevice & VkQueue", "via lock trampoline.", "SlicePool 1.2x ladder"],
      svgFoot: "96 MiB cap, 1s janitor",
      why: "When a complex layer still renders as a slice, Impeller Vulkan renders directly onto Stagecraft's own VkDevice and VkQueue with zero cross-device export overhead, backed by a self-reclaiming pool.",
      bullets: [
        "shell_queue.rs intercepts vkQueueSubmit/2 via vkGetInstanceProcAddr, serializes queue access, and bumps an atomic GENERATION so slice-write barriers emit only when Impeller actually submitted work.",
        "SlicePool allocates along a ~1.2x growth ladder (1408, 1728, 2112, 2560...) so growing cards reuse memory without reallocation storms.",
        "Bounded at 96 MiB: a lazy stagecraft-pool janitor destroys slices idle for 1 s and exits cleanly 5 s after the pool empties.",
      ],
      files: ["stagecraft/src/shell_queue.rs", "stagecraft/src/slice_pool.rs"],
      tiers: "Tier 3 fallback slices only (asleep in Tiers 0, 1, 2)",
    },
    retained_cache: {
      id: "retained_cache",
      stage: "STAGE 2 · EXPRESS LANES",
      title: "Zero-Engine Direct Scanout & Retained Replay",
      badge: "Zero Wakeup",
      svgTitle: "Zero-Engine Bypass",
      svgLines: ["Tier 0: Scanout Bypass", "DMA-BUF straight to KMS", "Tier 1: Scene Replay", "Rebinds buffers in Vk"],
      svgFoot: "0 Flutter / Dart wakeups",
      why: "When the shell is clean and only clients are producing frames, Stagecraft keeps Flutter, Dart, and Impeller completely asleep.",
      bullets: [
        "Tier 0 (Direct-Scanout Bypass): Commits fresh client DMA-BUFs directly to Volition/KMS planes without waking Flutter or touching Vulkan shaders.",
        "Tier 1 (Retained Scene Replay): Replays the retained composed scene directly in Vulkan, rebinding fresh client DMA-BUF/SHM handles and refreshing overlapping frosts with zero Flutter wakeups.",
        "Preserves exact buffer release guards, Wayland frame callbacks, wp_presentation feedback latches, and instant 1-frame Flutter resume.",
      ],
      files: ["stagecraft/src/lib.rs:replay_retained", "deniald/flutter_event_loop/frames.rs", "stagecraft/src/surface_feedback.rs"],
      tiers: "Tier 0 & Tier 1",
    },
    occlusion_cull: {
      id: "occlusion_cull",
      stage: "STAGE 3 · SCENE COMPILER",
      title: "2-Pass Occlusion Culler (Even Behind Glass)",
      badge: "Overdraw Killer",
      svgTitle: "2-Pass Occlusion Culler",
      svgLines: ["Top-to-bottom cover scan", "+ cull_after_frosts behind", "opaque cached glass."],
      svgFoot: "Splits up to 6 exposed rects",
      why: "A top-to-bottom visibility pass drops fully covered draws and splits partially covered ones into up to 6 exposed strips. A second pass after frost resolution even culls content hidden behind cached opaque glass.",
      bullets: [
        "Pass 1 (cull_with_scratch): Tracks opaque covers above while preserving pixels inside read regions needed by any fresh frost below.",
        "Pass 2 (cull_after_frosts): Once a frost is cached or frozen, opaque glass above acts as a solid occluder, clipping covered draws beneath whenever at least 16,384 pixels are saved.",
        "Reuses per-frame StageScratch and SubmitScratch vectors across frames to avoid hot-path allocations.",
      ],
      files: ["stagecraft/src/lib.rs:cull_with_scratch", "stagecraft/src/lib.rs:cull_after_frosts"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    geom_opts: {
      id: "geom_opts",
      stage: "STAGE 3 · SCENE COMPILER",
      title: "Geometry Tricks & Hardware CLEAR Folding",
      badge: "Pure Math",
      svgTitle: "Geometry & Pass Folding",
      svgLines: ["Hardware CLEAR folding,", "Jordan Curve interior box", "for wavy liquid paths."],
      svgFoot: "Disables blend on cores",
      why: "Before recording Vulkan commands, record.rs folds solid backgrounds into hardware clears, splits wavy polygons via the Jordan Curve Theorem, and strips alpha blending from opaque flat interiors.",
      bullets: [
        "fold_leading_clear: Leading unclipped solid fills become VK_ATTACHMENT_LOAD_OP_CLEAR with zero fragment shader invocations.",
        "path_inscribed_interior: Finds a provably sound axis-aligned box inside 15 to 64 edge wavy polygons via Liang-Barsky and ray-crossing so flat cores run zero-SSBO.",
        "Splits rounded windows and glass panes into blend-disabled opaque cores plus thin antialiased border strips.",
      ],
      files: ["stagecraft/src/record.rs"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    frost_planner: {
      id: "frost_planner",
      stage: "STAGE 3 · SCENE COMPILER",
      title: "Smart Frost Reuse & Damage Intersection",
      badge: "Blur Cache",
      svgTitle: "Smart Frost Planner",
      svgLines: ["Backdrop tokens +", "draw-below fingerprints.", "Superset BackdropGroup", "+ damage-vs-read check:", "repaints outside read box", "keep bar frost cached."],
      svgFoot: "+25% headroom room",
      why: "Live frosted glass stays cheap because Stagecraft caches every frost across frames and only recomputes it when real pixel damage intersects the exact region that frost samples.",
      bullets: [
        "Keyed by engine backdrop tokens or structural fingerprints of draws below, with superset BackdropGroup anchors for multi-tile notification shades.",
        "Single-buffer client windows stay out of the fingerprint: an app repainting below a glass bar never invalidates the bar's frost unless damage reaches that edge.",
        "Frost images allocate +25% headroom (rounded to 16 px) so scaling animations reuse the same GPU image without reallocating.",
      ],
      files: ["stagecraft/src/material.rs", "stagecraft/src/lib.rs:plan_backdrop_groups"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    lds_frost: {
      id: "lds_frost",
      stage: "STAGE 4 · VULKAN ENGINE",
      title: "Fused Shared-Memory (LDS) Compute Frost",
      badge: "Compute",
      svgTitle: "Fused LDS Frost",
      svgLines: ["frost_fused.comp: 16x16", "WG, 32x32 tile + 8 apron,", "[32][33] bank-free LDS."],
      svgFoot: "1 dispatch, 0 scratch",
      why: "Replaces 3 graphics render passes (Downsample -> H-Blur -> V-Blur), 4 pipeline barriers, and the intermediate frost.scratch VRAM texture with one single shared-memory compute dispatch.",
      bullets: [
        "16x16 workgroup loads a 32x32 downsampled tile (16x16 output + 8-texel apron on every side) into on-chip LDS memory.",
        "tile_in[32][33] and tile_h[32][17] use +1 row padding to eliminate power-of-two LDS bank conflicts across lanes.",
        "Lanes 0 and 1 compute exact f32 Gaussian weights once per workgroup; wider radii (> 8 texels) fall back cleanly to multi-pass graphics.",
      ],
      files: ["stagecraft/src/shaders/frost_fused.comp", "stagecraft/src/material.rs"],
      tiers: "Tiers 1, 2, 3, 4 (when a frost is dirty)",
    },
    shader_arsenal: {
      id: "shader_arsenal",
      stage: "STAGE 4 · VULKAN ENGINE",
      title: "34 Ultra-Specialized Shaders + Bindless",
      badge: "SPIR-V",
      svgTitle: "34 Specialized Shaders",
      svgLines: ["Zero-SSBO SDF & glyphs,", "Flat/Bevel liquid glass,", "Vk 1.2 Bindless batches,", "9 EOTFs + 3D LUT looks."],
      svgFoot: "Zero descriptor pushes",
      why: "Instead of forcing every draw through a bloated uber-shader, Stagecraft dispatches onto minimal dedicated shaders: 1-varying solid rects, zero-SSBO SDF shapes and glyphs, bindless multi-texture runs, flat-interior glass, and native HDR/LUT grading.",
      bullets: [
        "Vulkan 1.2 UPDATE_AFTER_BIND bindless table collapses multi-texture glyph, image, and simple slice runs into one instanced draw with zero descriptor pushes.",
        "Native Vulkan grading in window.glsl evaluates all 9 EOTFs, 3x3 gamut matrices, tone mapping, gamma 2.2 OETF, straight/optical alpha, and 3D .cube LUT looks.",
        "Glass shaders push hot fields via push constants (GLASS_PUSHED) and evaluate closed-form refraction, chromatic dispersion, and harmonic corner normals.",
      ],
      files: ["stagecraft/src/device.rs", "stagecraft/src/shaders/glass_shading.glsl", "stagecraft/src/shaders/window.glsl", "stagecraft/src/shaders/bindless_sample.glsl"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    pso_ledger: {
      id: "pso_ledger",
      stage: "STAGE 4 · VULKAN ENGINE",
      title: "Async PSO Specialization & Live VRAM Ledger",
      badge: "Zero-Stall",
      svgTitle: "Async PSO & Ledger",
      svgLines: ["15-bit kFeatures per batch", "on stagecraft-pso thread.", "256 hot PSOs warmed at", "boot (0.02 ms warm hit).", "VK_EXT_device_memory_", "report live VRAM audit."],
      svgFoot: "0 ms render-thread stall",
      why: "Worst-case uber-shaders starve mobile GPUs of register waves. Stagecraft specializes pipelines per batch via a 15-bit kFeatures constant compiled off-thread so frames never hitch.",
      bullets: [
        "While stagecraft-pso compiles a specialized pipeline in the background against the shared VkPipelineCache, the current frame draws immediately with the unspecialized pipeline.",
        "Persists up to 256 hot GPU pipelines in stagecraft-pipelines-VENDOR-DEVICE.txt and pre-builds them on startup, even after a Mesa or shader upgrade invalidates the cache.",
        "MemoryLedger hooks VK_EXT_device_memory_report to account for every byte of device-local VRAM across Stagecraft, Impeller, imports, and driver internals.",
      ],
      files: ["stagecraft/src/pipeline_store.rs", "stagecraft/src/memory_ledger.rs", "stagecraft/src/shaders/features.glsl"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    one_submit: {
      id: "one_submit",
      stage: "STAGE 5 · OUTPUT / KMS",
      title: "Single-Submit Frame + Async Upload Queue",
      badge: "Explicit Sync",
      svgTitle: "1-Submit Frame",
      svgLines: ["1 CmdBuf, 1 Submit,", "1 SYNC_FD export.", "Optional 2nd async", "upload queue (Vk 1.2)"],
      svgFoot: "Explicit sync only",
      why: "Every composed frame hits the GPU in one command buffer, one vkQueueSubmit, and exports one SYNC_FD fence passed straight into KMS IN_FENCE_FD with zero implicit driver waits.",
      bullets: [
        "Optional second Vulkan 1.2 upload queue synchronized with timeline semaphores offloads SHM texture and 3D LUT uploads from the graphics queue.",
        "The exported completion sync_file drives atomic KMS page flips, cross-GPU transfers, and exact client buffer release.",
        "Partial-repaint buffer damage keeps untouched pixels intact across rotating swapchain buffers.",
      ],
      files: ["stagecraft/src/device.rs", "stagecraft/src/lib.rs"],
      tiers: "Tiers 1, 2, 3, 4",
    },
    rotation_pass: {
      id: "rotation_pass",
      stage: "STAGE 5 · OUTPUT / KMS",
      title: "Android-Style Seamless Rotation Pass",
      badge: "Visual Polish",
      svgTitle: "Rotation Pass",
      svgLines: ["Android-style old", "snapshot + live turn"],
      svgFoot: "rotation_layers.frag",
      why: "When a phone or tablet rotates, Stagecraft snapshots the outgoing orientation and smoothly turns and cross-fades it with the live incoming layout over black in one extra Vulkan draw.",
      bullets: [
        "keep_rotation_snapshot captures the currently shown output image before the orientation switch.",
        "draw_rotation copies each live frame into a rotation layer and composites snapshot plus live via rotation_layers.frag.",
        "Temporary rotation layer images are released automatically as soon as the transition completes.",
      ],
      files: ["stagecraft/src/rotation.rs", "stagecraft/src/rotation_pass.rs", "stagecraft/src/shaders/rotation_layers.frag"],
      tiers: "Tier 4 (during screen rotation)",
    },
    kms_planes: {
      id: "kms_planes",
      stage: "STAGE 5 · OUTPUT / KMS",
      title: "KMS Hardware Planes & Display Scaling",
      badge: "Silicon Direct",
      svgTitle: "KMS Planes",
      svgLines: ["TEST_ONLY atomic,", "500 ms settle in,", "1-frame drop out.", "Transparent overlay", "+ hardware scaling"],
      svgFoot: "0 modesets, ever",
      why: "When a fullscreen RGB or YCbCr client buffer matches composed pixels identically, Stagecraft promotes it onto a hardware KMS plane alongside a transparent overlay plane for static shell chrome.",
      bullets: [
        "Composed is the truth, with zero modesets: every arrangement is validated with atomic TEST_ONLY first. Slow-in (500 ms settle), fast-out (1 frame), with session kill switches.",
        "With a transparent overlay buffer, video or games under a still shell draw nothing on the GPU at all.",
        "Supports pre-rotated buffers, even-pixel YCbCr chroma snapping, and hardware plane upscaling with display detail enhancement.",
      ],
      files: ["stagecraft/src/plane_candidates.rs", "docs/direct_scanout_plan.md"],
      tiers: "All Tiers (Direct on Tier 0; Composed scanout on Tiers 1 to 4)",
    },
  },
  shaders: {
    heading: "The 34 graphics programs + 2 dedicated passes",
    intro: "Each fast path strips out SSBO reads, blending, descriptor pushes, and worst-case register pressure.",
    groups: [
      {
        title: "Compose & Slices (8)",
        accent: "violet",
        desc: "Instanced, single-draw, opaque no-blend, and Vulkan 1.2 bindless multi-texture slice and client batches.",
        items: [
          "Compose",
          "ComposeSingle",
          "ComposeLayered",
          "SliceSimple",
          "SliceSimpleOpaque",
          "SliceSimpleBatch",
          "SliceSimpleBatchOpaque",
          "SliceSimpleBatchBindless (+Opaque)",
        ],
      },
      {
        title: "Liquid Glass & Frost (10 + 1 Compute)",
        accent: "ice",
        desc: "Fused LDS compute frost, wide-radius graphics blur fallback, flat-interior cores (blend off), and bevel refraction with chromatic dispersion.",
        items: [
          "frost_fused.comp (Compute)",
          "Glass",
          "GlassFlat",
          "GlassFlatOpaque",
          "WindowGlass",
          "WindowGlassOpaque",
          "WindowGlassFlat",
          "WindowGlassFlatOpaque",
          "WindowGlassLayered",
          "Downsample + Blur (fallback)",
        ],
      },
      {
        title: "Direct-Draw SDF Shapes (7)",
        accent: "emerald",
        desc: "Skip Impeller completely for solid rects, gradients, analytical rounded-rect shadows, circles, and wavy polygon paths.",
        items: [
          "Shape (full SDF + blur + grad)",
          "ShapeRect (1-varying)",
          "ShapeRectOpaque (no blend)",
          "ShapeSimple (zero-SSBO)",
          "ShapeSimpleClipped (flat clip)",
          "ShapePath (zero-SSBO poly)",
          "ShapePathClipped",
        ],
      },
      {
        title: "Direct Textures, Glyphs & Rotation (10 + 1)",
        accent: "amber",
        desc: "Zero-SSBO crisp glyphs, integer-aligned images, 5x5 bilinearly-paired text shadow blurs, bindless twins, and output rotation.",
        items: [
          "DirectTex (+Bindless)",
          "DirectTexImage (+Bindless)",
          "DirectTexGlyph (+Bindless)",
          "DirectTexBlur (+Bindless)",
          "DirectTexBlurClipped (+Bindless)",
          "rotation_layers (RotationPass)",
        ],
      },
    ],
    psoHeading: "Interactive 15-bit kFeatures PSO specializer",
    psoIntro: "Toggle the features a batch actually needs. Trimming unused shader branches cuts register pressure and raises GPU wave occupancy on mobile GPUs while stagecraft-pso compiles off-thread.",
    unionLabel: "Batch union mask (kFeatures)",
    composeKeyLabel: "Compose key (mask & 0x01FF)",
    glassKeyLabel: "Glass key (mask & 0x3E3C)",
    windowGlassKeyLabel: "WindowGlass key (mask & 0x4FFC)",
    complexityLabel: "Estimated shader complexity",
    complexityLevels: {
      low: {
        label: "Minimal register footprint (high wave occupancy)",
        note: "Dead branches are eliminated at SPIR-V compile time so small mobile GPUs keep high wave occupancy.",
      },
      mid: {
        label: "Specialized mid-tier pipeline",
        note: "Frame 1 draws immediately with the unspecialized fallback while stagecraft-pso compiles this bitmask off-thread.",
      },
      high: {
        label: "Near-unspecialized worst case",
        note: "When every bit a program reads is active, it shares the already-built unspecialized pipeline with zero extra compiles.",
      },
    },
    warmBootTitle: "Zero-stall warm-boot persistence",
    warmBootBody: "Each GPU saves up to 256 hot pipelines to stagecraft-pipelines-VENDOR-DEVICE.txt. Even after a Mesa or shader update invalidates VkPipelineCache, the background thread pre-builds saved pipelines ahead of frame 1 (0.02 ms warm cache hits).",
    featureBits: [
      { bit: 0x0001, name: "SLICE", desc: "Slices & textures", cost: 1 },
      { bit: 0x0002, name: "WINDOW", desc: "Client windows", cost: 1 },
      { bit: 0x0004, name: "CLIP", desc: "Single clip", cost: 2 },
      { bit: 0x0008, name: "CLIPS", desc: "Multi-clip loop", cost: 2 },
      { bit: 0x0010, name: "PATH", desc: "Polygon path SSBO", cost: 4 },
      { bit: 0x0020, name: "RRECT", desc: "Rounded clip SDF", cost: 2 },
      { bit: 0x0040, name: "GRADE", desc: "9 EOTFs + 3D LUT", cost: 4 },
      { bit: 0x0080, name: "STRIP", desc: "Backing strip", cost: 1 },
      { bit: 0x0100, name: "FRAME", desc: "Window frame", cost: 1 },
      { bit: 0x0200, name: "GLASS", desc: "Bevel refraction & rim", cost: 4 },
      { bit: 0x0400, name: "DISPERSION", desc: "RGB chromatic split", cost: 3 },
      { bit: 0x0800, name: "COLOR", desc: "Glass tint, sat & bright", cost: 2 },
      { bit: 0x1000, name: "SHAPED", desc: "Turned blur bounds", cost: 2 },
      { bit: 0x2000, name: "OVERLAY", desc: "Frozen glass overlay", cost: 1 },
      { bit: 0x4000, name: "BOUNDS", desc: "Window material box", cost: 1 },
    ],
  },
  frost: {
    heading: "Fused shared-memory (LDS) compute frost",
    intro: "For blur radii up to 8 frost texels, Stagecraft collapses an entire 3-pass graphics blur chain into one single compute dispatch.",
    savingsBadge: "-3 render passes · -4 barriers · 0 scratch VRAM",
    fallbackTitle: "Wide-radius fallback (> 8 texels)",
    fallbackBadge: "3 graphics passes + frost.scratch",
    fallbackSteps: [
      "Target image",
      "1. Downsample pass",
      "2. H-Blur -> frost.scratch",
      "3. V-Blur -> frost.tile",
    ],
    fallbackCopy: "Wide blurs beyond the 8-texel apron fall back cleanly to 3 graphics render passes, 4 image pipeline barriers, and a lazily allocated intermediate frost.scratch texture.",
    fusedTitle: "Standard path (<= 8 texels): frost_fused.comp",
    fusedBadge: "16x16 workgroup · 1 dispatch",
    fusedStages: [
      {
        title: "Stage 1: Load",
        code: "tile_in[32][33]",
        copy: "4 taps per thread fill the 16x16 core plus 8-texel apron. +1 row stride eliminates power-of-two LDS bank conflicts.",
      },
      {
        title: "Stage 2: H-Blur",
        code: "tile_h[32][17]",
        copy: "Lanes 0 and 1 compute exact f32 Gaussian weights once per workgroup; mediump horizontal blur stays entirely on-chip.",
      },
      {
        title: "Stage 3: V-Blur",
        code: "imageStore(dst)",
        copy: "Vertical Gaussian blur runs from shared memory and writes final frost texels directly to the storage image with zero scratch DRAM.",
      },
    ],
    tricksHeading: "Four GPU and geometry tricks under the hood",
    tricksIntro: "Pure math and low-level Vulkan discipline eliminate shader work before a single pixel shades.",
    tricks: [
      {
        title: "Jordan Curve Theorem path splitting",
        source: "record.rs · path_inscribed_interior",
        copy: "Wavy liquid reveal polygons (15 to 64 edges) would normally force every interior pixel to walk polygon edges in an SSBO. Stagecraft finds the widest horizontal edge-free Y-gap, verifies via exact Liang-Barsky and ray-crossing that no edge enters the padded inner rectangle, and routes the entire flat interior to a zero-SSBO fast path.",
      },
      {
        title: "Flat-interior liquid glass & harmonic normals",
        source: "shaders/glass_shading.glsl",
        copy: "Away from a glass pane's bevel, refraction and rim light are zero, so Stagecraft splits the core onto GlassFlat or WindowGlassFlatOpaque (one frost tap + precomputed affine color transform, blending off). Along the bevel, it evaluates harmonic smooth-min corner normals, closed-form refraction, chromatic dispersion, and background-tinted specular rim lighting.",
      },
      {
        title: "Hardware LOAD_OP_CLEAR folding",
        source: "record.rs · fold_leading_clear",
        copy: "When leading unclipped solid fills cover the render pass without rounding or gradients, Stagecraft folds them directly into the Vulkan attachment's VK_ATTACHMENT_LOAD_OP_CLEAR value. Tile-based mobile GPUs clear tile memory in hardware without running a single fragment invocation.",
      },
      {
        title: "Zero-stall shared-queue trampoline",
        source: "stagecraft/src/shell_queue.rs",
        copy: "Fallback Impeller slices render directly onto Stagecraft's own VkDevice and VkQueue with zero cross-device exports. Stagecraft intercepts vkQueueSubmit and vkQueueSubmit2 via vkGetInstanceProcAddr, serializes queue access, and bumps an atomic GENERATION counter so global slice-write barriers emit only when Impeller actually submitted work.",
      },
    ],
  },
};

const zhSchema: StagecraftSchemaData = {
  tabs: {
    architecture: "1. 帧管线与五级旁路",
    shaders: "2. 34 着色器矩阵与 kFeatures 管线特化",
    frost: "3. 融合 LDS 计算磨砂与 GPU 数学优化",
  },
  ladder: {
    heading: "五级自适应旁路阶梯",
    intro: "点击下方任意层级，查看 Stagecraft 如何自动降级到成本最低且像素完全一致的执行路径，让不需要的子系统彻底休眠。",
    labels: {
      trigger: "触发条件",
      awake: "唤醒管线",
      asleep: "休眠 / 绕过",
      cost: "开销特征",
    },
  },
  diagram: {
    heading: "交互式系统架构图（点击任意模块查看详情）",
    aria: "Stagecraft 交互式架构图，涵盖输入源、引擎切分阶段、场景编译器、Vulkan GPU 引擎与原子 KMS 输出。",
    legend: {
      shell: "外壳 / 引擎",
      compiler: "场景编译器",
      vulkan: "Vulkan GPU",
      kms: "零拷贝 / KMS",
    },
    columns: [
      "1. 输入源",
      "2. 引擎与舞台",
      "3. 场景编译器",
      "4. VULKAN 引擎",
      "5. 输出 / KMS",
    ],
    tier0Banner: "第 0 级直通车道：0% FLUTTER · 0% VULKAN · 0% EGL",
  },
  inspector: {
    whyHeading: "设计亮点",
    mechanicsHeading: "底层实现细节",
    filesHeading: "源码位置",
    activeTiersLabel: "生效层级：",
  },
  tierOrder: ["all", "0", "1", "2", "3", "4"],
  tiers: {
    all: {
      id: "all",
      button: "完整系统全景",
      badge: "全部 5 级路径",
      trigger: "覆盖桌面与移动设备的完整 Stagecraft 架构",
      awake: "全部 16 个子系统 + 遮挡反馈与显存账本",
      asleep: "点击第 0 至第 4 级查看各路径下哪些模块休眠",
      cost: "第 0 级 0% GPU，最高仅 1 次 VkSubmit",
    },
    "0": {
      id: "0",
      button: "第 0 级：零引擎直出",
      badge: "第 0 级 · DIRECT SCANOUT",
      trigger: "不透明全屏游戏或视频（RGB/YCbCr）稳定 500 ms 且外壳静止",
      awake: "Wayland DMA-BUF -> 零引擎旁路 -> KMS 原子平面翻页（IN_FENCE_FD）",
      asleep: "Dart UI、Flutter 引擎、Impeller、Stagecraft Vulkan 着色器、EGL",
      cost: "0 次合成通道、0 次 Flutter 唤醒、显示引擎硬件缩放",
    },
    "1": {
      id: "1",
      button: "第 1 级：保留场景重放",
      badge: "第 1 级 · 保留场景重放",
      trigger: "静止外壳或实时磨砂玻璃下方有客户端窗口或视频更新",
      awake: "客户端缓冲区 -> replay_retained -> 磨砂规划 -> Vulkan GPU -> 单次提交",
      asleep: "Dart UI、Flutter 引擎、Impeller、EGL（0 次 Flutter 唤醒）",
      cost: "直接在 Vulkan 中重新绑定新 DMA-BUF/SHM 并仅刷新重叠磨砂",
    },
    "2": {
      id: "2",
      button: "第 2 级：引擎轻量重合成",
      badge: "第 2 级 · RECOMPOSE",
      trigger: "图层树未变化，连续 4 帧以上仅外部纹理更新",
      awake: "引擎仅差分保留元数据脏区 -> 遮挡与磨砂规划 -> Vulkan 单次提交",
      asleep: "Dart 构建与布局、图层 Preroll/Paint、切片光栅化",
      cost: "100% 切片复用，仅计算增量脏区",
    },
    "3": {
      id: "3",
      button: "第 3 级：分层直接绘制",
      badge: "第 3 级 · 原生 VULKAN",
      trigger: "外壳动画中（下拉面板、概览、通知、液态玻璃、文字）",
      awake: "Flutter 切口 -> 直接绘制旁路 + 同队列切片 -> 编译器 -> Vulkan",
      asleep: "EGL 上下文（纯 Vulkan 会话从不创建）、未变动切片、被完全遮挡的应用",
      cost: "形状/路径/字形/图片跳过 Impeller；Bindless 合批；单次 VkSubmit",
    },
    "4": {
      id: "4",
      button: "第 4 级：旋转与回退兜底",
      badge: "第 4 级 · 混合安全网",
      trigger: "屏幕旋转过渡，或遇到需 GLES 转换的特殊客户端缓冲区",
      awake: "LazySharedEglContext / convert.rs + 类 Android 双层旋转通道",
      asleep: "绝不丢帧或崩溃；若客户端被迫发生拷贝则自动输出日志告警",
      cost: "跨 API 均由显式 sync_file 栅栏精准同步",
    },
  },
  nodes: {
    flutter_shell: {
      id: "flutter_shell",
      stage: "阶段 1 · 输入源",
      title: "原生 Flutter 外壳（零胶水代码）",
      badge: "Dart / UI",
      svgTitle: "原生 Flutter 外壳",
      svgLines: ["WindowPlane、玻璃、", "Texture，标准 Dart"],
      svgFoot: "无需外壳专用胶水",
      why: "Denial 的桌面与移动外壳保持 100% 标准 Flutter 写法。外壳与插件开发者照常编写普通组件，完全不需要接触 Vulkan 或自定义合成协议。",
      bullets: [
        "Flutter 分支会在 Denial 输出视图上自动将 WindowSurfaceLayer、BackdropFilterLayer 与 TextureLayer 识别为场景切口。",
        "重绘边界与合成态 TransformLayer 让概览卡片缩放移动时无需重录段落或场景根。",
        "兼容组透明度的单字形文本绘制在淡入淡出标签时无需额外离屏 saveLayer。",
      ],
      files: ["docs/STAGECRAFT.md", "dart_shell/", "denial-plugins/"],
      tiers: "第 2 级（仅差分）、第 3 级、第 4 级（第 0 与第 1 级完全休眠）",
    },
    wayland_clients: {
      id: "wayland_clients",
      stage: "阶段 1 · 输入源",
      title: "零拷贝 Wayland 客户端",
      badge: "DMA-BUF / SHM",
      svgTitle: "Wayland 客户端",
      svgLines: ["UBWC/AFBC DMA-BUF、", "YCbCr、MappedShmPool、", "原生多层子表面"],
      svgFoot: "零拷贝是铁律",
      why: "Stagecraft 将零拷贝作为硬性规则：压缩 DMA-BUF 与 YCbCr 视频帧以 GENERAL 布局在同一次提交内完成 FOREIGN 队列所有权获取、采样与归还。",
      bullets: [
        "多子表面原生窗口通过 ComposeLayered / WindowGlassLayered 直接分层绘制，避免合并到中间纹理拷贝。",
        "MappedShmPool 在受控原子内存预算内，将 CPU SHM 画面直接快照为不可变且 GPU 可导入的 GBM DMA-BUF。",
        "拷贝完成后立即释放 SHM 缓冲区，让客户端复用现有内存池而不是每次重绘重新分配。",
      ],
      files: ["stagecraft/src/client_buffer.rs", "stagecraft/src/mapped_shm.rs", "stagecraft/src/native_window.rs"],
      tiers: "全部层级（0、1、2、3、4）",
    },
    egl_lazy: {
      id: "egl_lazy",
      stage: "阶段 1 · 输入源",
      title: "零 EGL 启动与按需回退",
      badge: "安全回退",
      svgTitle: "惰性 EGL / 转换",
      svgLines: ["延迟 eglCreateContext"],
      svgFoot: "纯 Vulkan 下零 EGL",
      why: "在纯 Stagecraft Vulkan 会话中，deniald 通过 LazySharedEglContext 彻底延迟 eglCreateContext。除非遇到特殊格式需要 GLES 转换，否则 EGL 根本不会初始化。",
      bullets: [
        "原生 Vulkan 色彩分级（9 种 EOTF + 3D LUT）消除了 HDR 与色彩管理窗口的 GLES 转换拷贝。",
        "convert.rs 为每个纹理保留最多 2 个备用目标，并用显式 sync_file 栅栏同步跨 API 读取。",
        "若设备 GPU 无法打开 Vulkan，Denial 会整条路径干净回退到 Impeller GLES。",
      ],
      files: ["stagecraft/src/convert.rs", "compositor/kms/src/egl_context.rs"],
      tiers: "仅第 4 级回退（第 0 至第 3 级从不唤醒）",
    },
    visibility_fb: {
      id: "visibility_fb",
      stage: "阶段 1 · 反馈回路",
      title: "遮挡驱动的 1 Hz 客户端限频",
      badge: "省电机制",
      svgTitle: "遮挡可见性反馈",
      svgLines: ["被遮挡应用自动降频"],
      svgFoot: "144 Hz -> 1 Hz 回调",
      why: "当 Stagecraft 遮挡剔除证明某个客户端窗口在所有屏幕上都被不透明图层完全盖住时，会立即通知 Wayland 前端，让看不见的应用停止在每次刷新时白白消耗 CPU 和 GPU。",
      bullets: [
        "client_visibility.rs 按输出视图记录可见与隐藏纹理列表，并通过无锁原子版本号通知状态变化。",
        "完全被遮挡的 Wayland 表面只获得每秒 1 次帧回调，而非满帧率刷新。",
        "多屏安全：在屏幕 A 被遮挡但在屏幕 B 可见的窗口仍保持满帧率。",
      ],
      files: ["stagecraft/src/client_visibility.rs"],
      tiers: "第 1、2、3 级",
    },
    layered_cutter: {
      id: "layered_cutter",
      stage: "阶段 2 · 引擎与舞台",
      title: "Flutter 分支分层模式与直接绘制旁路",
      badge: "引擎 C++",
      svgTitle: "分层切口编排器",
      svgLines: ["在玻璃、窗口、纹理处", "切分帧结构。", "输出 ENTRY_DIRECT", "+ DenialRecompose"],
      svgFoot: "跳过 Preroll 与 Paint",
      why: "局部变化不再迫使整个输出重新光栅化。Flutter 分支按绘制顺序把每一帧切分为直接 GPU 图元、材质切口、外部纹理和缓存切片。",
      bullets: [
        "ENTRY_DIRECT 让形状、圆角矩形、渐变、模糊阴影、多边形路径、图片与文字字形完全绕过 Impeller 光栅化。",
        "图层树连续 4 帧仅外部纹理变化后，DenialRecompose 直接跳过 Preroll 与 Paint，仅差分保留元数据计算脏区。",
        "切片按互不重叠的绘制区域矩形（最多 32 块且面积占比 <= 75%）搬运，窗口阴影等镂空元素不会重复覆盖中心区域。",
      ],
      files: ["flutter-fork: flow/embedded_views.h", "flutter-fork: embedder_external_view_embedder.cc", "compositor/flutter-engine/src/scene.rs"],
      tiers: "第 2 级（重合成）、第 3 级（构建）、第 4 级（第 0 与第 1 级休眠）",
    },
    impeller_queue: {
      id: "impeller_queue",
      stage: "阶段 2 · 引擎与舞台",
      title: "共享队列回退切片与 96 MiB 切片池",
      badge: "零导出",
      svgTitle: "共享队列切片池",
      svgLines: ["复用同一 VkDevice/Queue", "并经由锁跳板同步。", "SlicePool 1.2x 阶梯"],
      svgFoot: "96 MiB 上限 · 1 秒回收",
      why: "少数需要切片渲染的复杂图层由 Impeller Vulkan 直接画在 Stagecraft 自己的 VkDevice 和 VkQueue 上，零跨设备导出，并由自动回收池管理显存。",
      bullets: [
        "shell_queue.rs 通过 vkGetInstanceProcAddr 拦截 vkQueueSubmit/2，串行化队列访问并递增原子 GENERATION，仅在 Impeller 真正提交时才发出切片写屏障。",
        "SlicePool 按约 1.2 倍尺寸阶梯（1408、1728、2112、2560...）分配，缩放动画期间稳定复用显存。",
        "池上限 96 MiB：惰性启动的 stagecraft-pool 清理线程会销毁闲置 1 秒的切片，池空 5 秒后自动退出。",
      ],
      files: ["stagecraft/src/shell_queue.rs", "stagecraft/src/slice_pool.rs"],
      tiers: "仅第 3 级回退切片（第 0、1、2 级休眠）",
    },
    retained_cache: {
      id: "retained_cache",
      stage: "阶段 2 · 极速通道",
      title: "零引擎直出旁路与保留场景重放",
      badge: "零唤醒",
      svgTitle: "零引擎旁路引擎",
      svgLines: ["第 0 级：直出旁路", "DMA-BUF 直达 KMS", "第 1 级：场景重放", "Vulkan 内直接重绑"],
      svgFoot: "0 次 Flutter / Dart 唤醒",
      why: "当外壳静止、只有应用窗口在刷新画面时，Stagecraft 让 Flutter、Dart 与 Impeller 全程保持休眠。",
      bullets: [
        "第 0 级（直出旁路）：把客户端新提交的 DMA-BUF 直接交给 Volition/KMS 显示平面，既不唤醒 Flutter 也不运行 Vulkan 着色器。",
        "第 1 级（保留场景重放）：在 Vulkan 中直接重放缓存场景，替换最新客户端 DMA-BUF/SHM 并仅刷新重叠区域的磨砂，0 次 Flutter 唤醒。",
        "完整保留缓冲区释放守卫、Wayland 帧回调、wp_presentation 反馈锁存，以及 1 帧内无缝恢复 Flutter。",
      ],
      files: ["stagecraft/src/lib.rs:replay_retained", "deniald/flutter_event_loop/frames.rs", "stagecraft/src/surface_feedback.rs"],
      tiers: "第 0 级与第 1 级",
    },
    occlusion_cull: {
      id: "occlusion_cull",
      stage: "阶段 3 · 场景编译器",
      title: "双通道遮挡剔除（穿透缓存玻璃）",
      badge: "消除重绘",
      svgTitle: "双通道遮挡剔除",
      svgLines: ["自顶向下遮挡扫描", "+ cull_after_frosts 剔除", "不透明缓存玻璃后方"],
      svgFoot: "最多拆分为 6 块可见区",
      why: "自顶向下可见性扫描不仅丢弃完全被遮挡的绘制，还会把局部可见元素拆分成最多 6 块裸露条带。磨砂解析后的第二轮扫描甚至会剔除被不透明缓存玻璃盖住的内容。",
      bullets: [
        "第 1 轮（cull_with_scratch）：追踪上方不透明遮挡区域，同时避开下方新鲜磨砂需要采样的读取范围。",
        "第 2 轮（cull_after_frosts）：一旦磨砂命中缓存或冻结，上方不透明玻璃即成为实心遮挡体，省下 >= 16,384 像素时直接裁剪下方绘制。",
        "复用每帧 StageScratch 与 SubmitScratch 容器，消除热路径堆分配。",
      ],
      files: ["stagecraft/src/lib.rs:cull_with_scratch", "stagecraft/src/lib.rs:cull_after_frosts"],
      tiers: "第 1、2、3、4 级",
    },
    geom_opts: {
      id: "geom_opts",
      stage: "阶段 3 · 场景编译器",
      title: "几何拆分与硬件 CLEAR 折叠",
      badge: "纯数学优化",
      svgTitle: "几何与通道折叠",
      svgLines: ["硬件 CLEAR 折叠、", "若尔当曲线内接矩形", "加速波浪液态路径"],
      svgFoot: "核心区关闭混合",
      why: "在录制任何一条 Vulkan 指令之前，record.rs 用纯数学把底色折叠进硬件清屏、用若尔当曲线定理拆解波浪路径，并关闭不透明核心区的 Alpha 混合。",
      bullets: [
        "fold_leading_clear：覆盖通道的起始纯色矩形直接折叠为 VK_ATTACHMENT_LOAD_OP_CLEAR，零片元着色器开销。",
        "path_inscribed_interior：用 Liang-Barsky 与射线法在 15 到 64 边波浪路径内提取可证明安全的内接矩形，让核心区直走零 SSBO 快路径。",
        "将圆角窗口与玻璃拆分为关闭混合的平坦核心与细窄的抗锯齿/倒角边缘条带。",
      ],
      files: ["stagecraft/src/record.rs"],
      tiers: "第 1、2、3、4 级",
    },
    frost_planner: {
      id: "frost_planner",
      stage: "阶段 3 · 场景编译器",
      title: "智能磨砂复用与脏区求交",
      badge: "模糊缓存",
      svgTitle: "智能磨砂规划器",
      svgLines: ["引擎背景令牌 +", "下方绘制指纹校验。", "超集 BackdropGroup", "+ 脏区与采样区求交：", "顶栏下方窗口重绘", "不使顶栏磨砂失效"],
      svgFoot: "+25% 增长余量",
      why: "实时毛玻璃通常是续航杀手。Stagecraft 跨帧缓存每一块磨砂，仅当实际像素脏区与磨砂采样区域相交时才重新计算。",
      bullets: [
        "使用引擎背景令牌或下方绘制结构指纹作为键，并支持通知下拉面板的多卡片超集 BackdropGroup 锚点。",
        "单缓冲客户端窗口不混入结构指纹：浏览器在玻璃顶栏下方重绘时，只要脏区未触及顶栏采样边沿，顶栏磨砂完全零重算。",
        "磨砂图像预留 +25% 增长空间（按 16 px 对齐），缩放动画复用同一块 GPU 纹理。",
      ],
      files: ["stagecraft/src/material.rs", "stagecraft/src/lib.rs:plan_backdrop_groups"],
      tiers: "第 1、2、3、4 级",
    },
    lds_frost: {
      id: "lds_frost",
      stage: "阶段 4 · VULKAN 引擎",
      title: "融合共享内存（LDS）计算磨砂",
      badge: "计算着色器",
      svgTitle: "融合 LDS 磨砂",
      svgLines: ["frost_fused.comp：16x16", "工作组，32x32 瓦片+8 边", "[32][33] 无 Bank 冲突"],
      svgFoot: "1 次派发 · 0 临时纹理",
      why: "用单次共享内存计算派发直接替代 3 个图形渲染通道（降采样 -> 横向模糊 -> 纵向模糊）、4 道管线屏障与整张 frost.scratch 临时显存纹理。",
      bullets: [
        "16x16 工作组把 32x32 降采样瓦片（16x16 输出 + 四周 8 纹素光环）加载到片上 LDS 共享内存。",
        "tile_in[32][33] 与 tile_h[32][17] 通过 +1 行填充彻底消除 2 的幂次 LDS Bank 冲突。",
        "仅 0 号与 1 号线程按精确 f32 计算高斯权重；超过 8 纹素的超大半径平滑回退到多通道图形模糊。",
      ],
      files: ["stagecraft/src/shaders/frost_fused.comp", "stagecraft/src/material.rs"],
      tiers: "第 1、2、3、4 级（磨砂脏时运行）",
    },
    shader_arsenal: {
      id: "shader_arsenal",
      stage: "阶段 4 · VULKAN 引擎",
      title: "34 套精细着色器 + Bindless 合批",
      badge: "SPIR-V",
      svgTitle: "34 套专用着色器",
      svgLines: ["零 SSBO SDF 与字形、", "平面/倒角液态玻璃、", "Vk 1.2 Bindless 合批、", "9 种 EOTF + 3D LUT"],
      svgFoot: "零描述符推送",
      why: "Stagecraft 不把所有绘制塞进臃肿的超级着色器，而是分派到极精简的专用管线：单变量纯色矩形、零 SSBO 形状与字形、Bindless 多纹理批次、平坦核心玻璃以及原生 HDR/LUT 色彩分级。",
      bullets: [
        "Vulkan 1.2 UPDATE_AFTER_BIND Bindless 表把多纹理字形、图片与简单切片合并成单次实例化绘制，零描述符推送。",
        "window.glsl 原生评估全部 9 种 EOTF、3x3 色域矩阵、色调映射、Gamma 2.2 OETF、直通/光学 Alpha 与 3D .cube LUT。",
        "玻璃着色器通过 Push Constants 推送高频字段（GLASS_PUSHED），在倒角处计算闭合形式折射、色散与调和平滑角法线。",
      ],
      files: ["stagecraft/src/device.rs", "stagecraft/src/shaders/glass_shading.glsl", "stagecraft/src/shaders/window.glsl", "stagecraft/src/shaders/bindless_sample.glsl"],
      tiers: "第 1、2、3、4 级",
    },
    pso_ledger: {
      id: "pso_ledger",
      stage: "阶段 4 · VULKAN 引擎",
      title: "异步 PSO 管线特化与实时显存账本",
      badge: "零卡顿",
      svgTitle: "异步 PSO 与显存账本",
      svgLines: ["按批次特化 15 位 kFeatures", "由 stagecraft-pso 编译。", "启动预热 256 条热管线", "（热缓存命中 0.02 ms）。", "VK_EXT_device_memory_", "report 实时显存审计"],
      svgFoot: "渲染线程 0 ms 阻塞",
      why: "全功能超级着色器会吃光移动 GPU 的寄存器波前。Stagecraft 按批次使用 15 位 kFeatures 特化常量在后台线程编译精简管线，绝不阻塞主渲染线程。",
      bullets: [
        "后台 stagecraft-pso 线程基于共享 VkPipelineCache 编译特化管线期间，当前帧立即使用通用管线绘制，绝不掉帧。",
        "将最多 256 条高频管线持久化到 stagecraft-pipelines-VENDOR-DEVICE.txt，即使 Mesa 或着色器升级使缓存失效，也会在首帧前后台预编译完毕。",
        "MemoryLedger 挂载 VK_EXT_device_memory_report，实时统计 Stagecraft、Impeller、导入缓冲区与驱动内部的每一字节显存。",
      ],
      files: ["stagecraft/src/pipeline_store.rs", "stagecraft/src/memory_ledger.rs", "stagecraft/src/shaders/features.glsl"],
      tiers: "第 1、2、3、4 级",
    },
    one_submit: {
      id: "one_submit",
      stage: "阶段 5 · 输出 / KMS",
      title: "单次提交帧模型 + 异步上传队列",
      badge: "显式同步",
      svgTitle: "单次提交输出",
      svgLines: ["1 命令缓冲 · 1 次提交", "1 个 SYNC_FD 导出。", "可选 Vulkan 1.2", "第二异步上传队列"],
      svgFoot: "纯显式栅栏同步",
      why: "每个合成帧只录 1 个命令缓冲、只做 1 次 vkQueueSubmit，并导出 1 个 SYNC_FD 直接传入 KMS 的 IN_FENCE_FD，杜绝隐式驱动等待。",
      bullets: [
        "可选的第二个 Vulkan 1.2 上传队列配合时间线信号量，把 SHM 纹理与 3D LUT 上传从图形队列卸载出去。",
        "导出的完成 sync_file 统一驱动原子 KMS 翻页、跨 GPU 传输以及客户端缓冲区的精确释放。",
        "结合局部重绘脏区历史，轮转缓冲中未变化的像素原样保留。",
      ],
      files: ["stagecraft/src/device.rs", "stagecraft/src/lib.rs"],
      tiers: "第 1、2、3、4 级",
    },
    rotation_pass: {
      id: "rotation_pass",
      stage: "阶段 5 · 输出 / KMS",
      title: "类 Android 无缝屏幕旋转通道",
      badge: "视觉过渡",
      svgTitle: "旋转过渡通道",
      svgLines: ["旧画面快照与新布局", "同步旋转淡入淡出"],
      svgFoot: "rotation_layers.frag",
      why: "手机或平板旋转屏幕时，Stagecraft 抓取旋转前的输出快照，并在黑底上通过一次额外 Vulkan 绘制平滑旋转并交叉淡入新方向布局。",
      bullets: [
        "keep_rotation_snapshot 在方向切换前捕获当前显示的完整输出画面。",
        "draw_rotation 将旋转期间的新画面复制到活图层，并由 rotation_layers.frag 合成快照与活图层。",
        "旋转结束后，临时图层图像会在相关 GPU 绘制完成时自动回收。",
      ],
      files: ["stagecraft/src/rotation.rs", "stagecraft/src/rotation_pass.rs", "stagecraft/src/shaders/rotation_layers.frag"],
      tiers: "第 4 级（屏幕旋转期间）",
    },
    kms_planes: {
      id: "kms_planes",
      stage: "阶段 5 · 输出 / KMS",
      title: "KMS 硬件显示平面与硬件缩放",
      badge: "直达显示芯片",
      svgTitle: "KMS 硬件平面",
      svgLines: ["TEST_ONLY 原子验证、", "500 ms 稳定升入、", "1 帧即刻退出。", "透明叠加平面", "+ 硬件缩放锐化"],
      svgFoot: "全程 0 次模式切换",
      why: "当全屏 RGB 或 YCbCr 客户端画面与合成结果逐像素一致时，Stagecraft 会将其升入硬件 KMS 主平面，并把上方外壳元素放到透明硬件叠加平面上。",
      bullets: [
        "以合成画面为真值且绝不触发模式切换：所有平面排布均先经原子 TEST_ONLY 验证，慢进（500 ms 稳定）快出（1 帧退出），自带会话熔断开关。",
        "配备透明叠加缓冲后，静止外壳下播放视频或运行全屏游戏时，GPU 绘制次数直接归零。",
        "支持预旋转缓冲区、YCbCr 偶数像素色度对齐以及显示引擎硬件缩放与细节增强。",
      ],
      files: ["stagecraft/src/plane_candidates.rs", "docs/direct_scanout_plan.md"],
      tiers: "全部层级（第 0 级直出；第 1 至第 4 级合成输出）",
    },
  },
  shaders: {
    heading: "34 套图形着色器 + 2 个专用通道",
    intro: "每条快路径都剥离多余的 SSBO 读取、混合、描述符推送与最坏情况寄存器压力。",
    groups: [
      {
        title: "合成与切片（8）",
        accent: "violet",
        desc: "单实例、多实例、不透明无混合以及 Vulkan 1.2 Bindless 多纹理切片与客户端批次。",
        items: [
          "Compose",
          "ComposeSingle",
          "ComposeLayered",
          "SliceSimple",
          "SliceSimpleOpaque",
          "SliceSimpleBatch",
          "SliceSimpleBatchOpaque",
          "SliceSimpleBatchBindless (+Opaque)",
        ],
      },
      {
        title: "液态玻璃与磨砂（10 + 1 计算）",
        accent: "ice",
        desc: "融合 LDS 计算磨砂、大半径图形模糊回退、关闭混合的平坦玻璃核心，以及带色散的倒角折射。",
        items: [
          "frost_fused.comp（计算）",
          "Glass",
          "GlassFlat",
          "GlassFlatOpaque",
          "WindowGlass",
          "WindowGlassOpaque",
          "WindowGlassFlat",
          "WindowGlassFlatOpaque",
          "WindowGlassLayered",
          "Downsample + Blur（回退）",
        ],
      },
      {
        title: "直接绘制 SDF 形状（7）",
        accent: "emerald",
        desc: "纯色矩形、渐变、解析圆角阴影、圆形与波浪多边形路径全部跳过 Impeller。",
        items: [
          "Shape（完整 SDF + 阴影 + 渐变）",
          "ShapeRect（单变量）",
          "ShapeRectOpaque（无混合）",
          "ShapeSimple（零 SSBO）",
          "ShapeSimpleClipped（平面裁剪）",
          "ShapePath（零 SSBO 多边形）",
          "ShapePathClipped",
        ],
      },
      {
        title: "直接纹理、字形与旋转（10 + 1）",
        accent: "amber",
        desc: "零 SSBO 锐利字形、像素对齐图像、5x5 双线性成对高斯文字阴影、Bindless 孪生变体与输出旋转。",
        items: [
          "DirectTex (+Bindless)",
          "DirectTexImage (+Bindless)",
          "DirectTexGlyph (+Bindless)",
          "DirectTexBlur (+Bindless)",
          "DirectTexBlurClipped (+Bindless)",
          "rotation_layers (RotationPass)",
        ],
      },
    ],
    psoHeading: "交互式 15 位 kFeatures 管线特化器",
    psoIntro: "勾选当前批次真正需要的特性位。在移动 GPU 上裁剪未使用分支可显著降低寄存器压力、提升波前并发度，同时由 stagecraft-pso 在后台线程完成编译。",
    unionLabel: "批次并集掩码（kFeatures）",
    composeKeyLabel: "Compose 键值（mask & 0x01FF）",
    glassKeyLabel: "Glass 键值（mask & 0x3E3C）",
    windowGlassKeyLabel: "WindowGlass 键值（mask & 0x4FFC）",
    complexityLabel: "预估着色器复杂度",
    complexityLevels: {
      low: {
        label: "极低寄存器占用（最高波前并发）",
        note: "SPIR-V 编译阶段直接消除死分支，小规格移动 GPU 也能保持高波前占用率。",
      },
      mid: {
        label: "特化中档管线",
        note: "首帧立即使用通用管线绘制，同时 stagecraft-pso 在后台编译此精确掩码管线，后续帧无缝切换。",
      },
      high: {
        label: "接近全特性最坏情况",
        note: "当着色器读取的所有位都启用时，直接复用现成的通用管线，不产生额外编译。",
      },
    },
    warmBootTitle: "零卡顿启动预热持久化",
    warmBootBody: "每块 GPU 会把最多 256 条高频管线记录在 stagecraft-pipelines-VENDOR-DEVICE.txt。即使 Mesa 或着色器升级导致 VkPipelineCache 失效，后台线程也会在首帧前自动重建（热缓存命中仅 0.02 ms）。",
    featureBits: [
      { bit: 0x0001, name: "SLICE", desc: "切片与纹理", cost: 1 },
      { bit: 0x0002, name: "WINDOW", desc: "客户端窗口", cost: 1 },
      { bit: 0x0004, name: "CLIP", desc: "单个裁剪", cost: 2 },
      { bit: 0x0008, name: "CLIPS", desc: "多裁剪循环", cost: 2 },
      { bit: 0x0010, name: "PATH", desc: "多边形路径 SSBO", cost: 4 },
      { bit: 0x0020, name: "RRECT", desc: "圆角矩形 SDF", cost: 2 },
      { bit: 0x0040, name: "GRADE", desc: "9 种 EOTF + 3D LUT", cost: 4 },
      { bit: 0x0080, name: "STRIP", desc: "窗口背条", cost: 1 },
      { bit: 0x0100, name: "FRAME", desc: "窗口边框", cost: 1 },
      { bit: 0x0200, name: "GLASS", desc: "倒角折射与边缘光", cost: 4 },
      { bit: 0x0400, name: "DISPERSION", desc: "RGB 色散分离", cost: 3 },
      { bit: 0x0800, name: "COLOR", desc: "玻璃染色与明度", cost: 2 },
      { bit: 0x1000, name: "SHAPED", desc: "旋转模糊边界", cost: 2 },
      { bit: 0x2000, name: "OVERLAY", desc: "冻结玻璃叠层", cost: 1 },
      { bit: 0x4000, name: "BOUNDS", desc: "窗口材质范围", cost: 1 },
    ],
  },
  frost: {
    heading: "融合共享内存（LDS）计算磨砂",
    intro: "只要模糊半径不超过 8 个磨砂纹素，Stagecraft 就会把整条 3 通道图形模糊链折叠为单次计算派发。",
    savingsBadge: "减少 3 个渲染通道 · 减少 4 道屏障 · 0 临时显存",
    fallbackTitle: "大半径回退路径（> 8 纹素）",
    fallbackBadge: "3 个图形通道 + frost.scratch",
    fallbackSteps: [
      "当前目标图像",
      "1. 降采样通道",
      "2. 横向模糊 -> frost.scratch",
      "3. 纵向模糊 -> frost.tile",
    ],
    fallbackCopy: "超过 8 纹素光环的超大半径模糊会自动回退为 3 个独立图形渲染通道、4 道图像屏障以及按需分配的 frost.scratch 中间纹理。",
    fusedTitle: "标准路径（<= 8 纹素）：frost_fused.comp",
    fusedBadge: "16x16 工作组 · 单次派发",
    fusedStages: [
      {
        title: "阶段 1：加载瓦片",
        code: "tile_in[32][33]",
        copy: "每线程采样 4 次填满 16x16 核心与四周 8 纹素光环，+1 行填充彻底消除 2 的幂次 LDS Bank 冲突。",
      },
      {
        title: "阶段 2：横向模糊",
        code: "tile_h[32][17]",
        copy: "0 号与 1 号线程按精确 f32 算出高斯权重，mediump 横向模糊全程留在片上共享内存。",
      },
      {
        title: "阶段 3：纵向写出",
        code: "imageStore(dst)",
        copy: "从共享内存完成纵向高斯模糊，直接写入目标存储图像，彻底省去临时 DRAM 读写。",
      },
    ],
    tricksHeading: "底层四项 GPU 与几何优化",
    tricksIntro: "在片元着色器运行之前，用纯数学与严谨的 Vulkan 调度先砍掉大量无效计算。",
    tricks: [
      {
        title: "若尔当曲线定理路径拆分",
        source: "record.rs · path_inscribed_interior",
        copy: "15 到 64 边的波浪液态显露路径原本会让内部每个像素都去遍历 SSBO 边表。Stagecraft 找出最宽的无横向边 Y 缝隙，用精确 Liang-Barsky 与射线奇偶检测验证内接矩形安全，把整片平坦核心直接导向零 SSBO 快路径。",
      },
      {
        title: "平坦核心液态玻璃与调和角法线",
        source: "shaders/glass_shading.glsl",
        copy: "远离玻璃倒角的核心区没有折射和边缘高光，因此 Stagecraft 将核心拆分到 GlassFlat 或 WindowGlassFlatOpaque（单次采样 + 预计算仿射色彩矩阵，关闭混合）；仅在倒角处计算调和平滑角法线、闭合折射、色散与自适应边缘高光。",
      },
      {
        title: "硬件 LOAD_OP_CLEAR 折叠",
        source: "record.rs · fold_leading_clear",
        copy: "当帧开头的无裁剪纯色填充覆盖整个渲染通道且没有圆角或渐变时，Stagecraft 会将其直接折叠进 Vulkan 附件的 VK_ATTACHMENT_LOAD_OP_CLEAR 清屏值，移动分块 GPU 直接在硬件清块，零片元着色器调用。",
      },
      {
        title: "零停顿共享队列跳板",
        source: "stagecraft/src/shell_queue.rs",
        copy: "回退切片直接画在 Stagecraft 自己的 VkDevice 和 VkQueue 上，无需跨设备导出。Stagecraft 通过 vkGetInstanceProcAddr 拦截 vkQueueSubmit/2 并递增原子 GENERATION，仅在 Impeller 真正提交过工作时才发出全局切片写屏障。",
      },
    ],
  },
};

export function getStagecraftSchema(locale: Locale): StagecraftSchemaData {
  return locale === "zh-CN" ? zhSchema : enSchema;
}
