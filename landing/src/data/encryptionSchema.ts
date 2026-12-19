import type { Locale } from "../i18n/utils";

export type EncNodeId =
  | "denial_lock"
  | "encrypted_dirs"
  | "pwe_daemon"
  | "tee_workers"
  | "kernel_fscrypt"
  | "gatekeeper_ta"
  | "keymint_ta"
  | "ufs_rpmb"
  | "soc_huk"
  | "ufs_ice";

export type EncStepId = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface EncStep {
  id: EncStepId;
  short: string;
  title: string;
  badge: string;
  badgeTone: "violet" | "emerald" | "ice" | "amber";
  nodes: EncNodeId[];
  what: string;
  why: string;
  protects: string[];
  files: string[];
}

export interface EncNodeCopy {
  title: string;
  lines: string[];
  foot: string;
  step: EncStepId;
}

export interface EncThreat {
  attack: string;
  verdict: string;
  tone: "emerald" | "ice" | "amber";
  mechanism: string;
  evidence: string;
}

export interface EncProtectionItem {
  title: string;
  copy: string;
}

export interface EncBoundaryRow {
  component: string;
  isolation: string;
  sees: string;
  neverSees: string;
}

export interface EncryptionSchemaData {
  tabs: {
    flow: string;
    boxes: string;
    threats: string;
  };
  flow: {
    heading: string;
    intro: string;
    prev: string;
    next: string;
    columns: [string, string, string, string];
    wallTop: string;
    wallSub: string;
    hmacLabel: string;
    legend: {
      session: string;
      root: string;
      tee: string;
      silicon: string;
    };
    aria: string;
    inspectorLabels: {
      what: string;
      why: string;
      protects: string;
      source: string;
    };
  };
  nodes: Record<EncNodeId, EncNodeCopy>;
  steps: EncStep[];
  boxes: {
    heading: string;
    diskBadge: string;
    outerTag: string;
    outerSub: string;
    outerBadge: string;
    outerCards: Array<{ title: string; copy: string }>;
    innerTag: string;
    innerSub: string;
    innerBadge: string;
    coreTag: string;
    coreSub: string;
    coreBadge: string;
    recoveryTag: string;
    recoveryBadge: string;
    recoveryCopy: string;
    sidebarHeading: string;
    protections: EncProtectionItem[];
  };
  threats: {
    heading: string;
    intro: string;
    items: EncThreat[];
  };
  boundaries: {
    heading: string;
    intro: string;
    cols: [string, string, string, string];
    rows: EncBoundaryRow[];
  };
}

const EN_SCHEMA: EncryptionSchemaData = {
  tabs: {
    flow: "1. Cold-Boot Unlock Flow",
    boxes: "2. Nested Key Boxes",
    threats: "3. Threat Model & Honest Limits",
  },
  flow: {
    heading: "Step-by-step hardware unlock sequence",
    intro:
      "Click any step or diagram block to trace how a typed PIN crosses from the unprivileged lock screen into ARM TrustZone, UFS RPMB, and the UFS Inline Crypto Engine.",
    prev: "Previous",
    next: "Next",
    columns: [
      "USER SESSION (UID 1000)",
      "ROOT LINUX (SO_PEERCRED)",
      "ARM TRUSTZONE (TEE)",
      "HARDWARE SILICON",
    ],
    wallTop: "CPU EL3",
    wallSub: "SMC wall",
    hmacLabel: "Boot Shared HMAC Key",
    legend: {
      session: "User session",
      root: "Root daemons & kernel",
      tee: "TrustZone (KeyMint / Gatekeeper)",
      silicon: "RPMB, SoC HUK & UFS ICE",
    },
    aria: "Interactive security schematic of Denial Mobile TrustZone folder encryption across four trust boundaries",
    inspectorLabels: {
      what: "What happens",
      why: "Why this makes it secure",
      protects: "Active protections",
      source: "Implementation",
    },
  },
  nodes: {
    denial_lock: {
      title: "Denial Lock Screen",
      lines: ["Touch PIN pad UI", "Cannot read /home yet"],
      foot: "UID 1000 · gatekeeper grp",
      step: 0,
    },
    encrypted_dirs: {
      title: "Encrypted Folders",
      lines: ["/home/<user>", "Droidloom Android data"],
      foot: "fscrypt v2 · unreadable locked",
      step: 6,
    },
    pwe_daemon: {
      title: "phonewave-encryption",
      lines: ["unlock.sock (0660)", "Argon2id + AES-256-GCM", "Zeroizes all secrets"],
      foot: "Root · ProtectSystem=strict",
      step: 5,
    },
    tee_workers: {
      title: "Root TEE Workers",
      lines: ["gatekeeper-worker", "keymint-disk-worker", "SO_PEERCRED checked"],
      foot: "disk.sock · 0600 root:root",
      step: 1,
    },
    kernel_fscrypt: {
      title: "Kernel fscrypt",
      lines: ["FS_IOC_ADD_KEY", "inlinecrypt root mount"],
      foot: "Key ID: <key-id>",
      step: 6,
    },
    gatekeeper_ta: {
      title: "Gatekeeper (in TEE)",
      lines: ["Verifies PIN in TEE", "Enforces RPMB lockout", "Unlocks user SID table"],
      foot: "Signs 69 B HAT (HMAC)",
      step: 1,
    },
    keymint_ta: {
      title: "KeyMint (in TEE)",
      lines: ["Unwraps opaque key blob", "Mints random op_handle", "Checks HAT MAC + SID"],
      foot: "AES-256-GCM decrypt",
      step: 2,
    },
    ufs_rpmb: {
      title: "UFS RPMB",
      lines: ["Replay-protected flash", "Failure count & timer", "Wrapped user secret"],
      foot: "MAC-signed commits",
      step: 1,
    },
    soc_huk: {
      title: "SoC Fuse / HUK",
      lines: ["Device-unique root key", "Hardware-bound KDF"],
      foot: "Never enters Linux",
      step: 2,
    },
    ufs_ice: {
      title: "UFS ICE Engine",
      lines: ["AES-256-XTS contents", "Inode + block IVs"],
      foot: "Hardware inline crypto",
      step: 6,
    },
  },
  steps: [
    {
      id: 0,
      short: "1. PIN Entry",
      title: "Denial sends the typed PIN to phonewave-encryption",
      badge: "Isolation boundary",
      badgeTone: "ice",
      nodes: ["denial_lock", "pwe_daemon"],
      what: "At boot, /home/<user> has no key loaded and /run/phonewave-encryption/locked tells Denial to show only the lock screen PIN pad. Denial sends the typed PIN over /run/phonewave-encryption/unlock.sock (0660 root:gatekeeper) and wipes its buffer immediately.",
      why: "Unprivileged session code never reads /var/lib/phonewave-encryption/state, never accesses /run/phonewave-keymint/disk.sock (root-only 0600), and never sees the fscrypt key K.",
      protects: [
        "Socket ACL (0660) plus SO_PEERCRED identity verification",
        "PIN never touches argv, environment variables, disk, or logs",
        "User buffer explicitly zeroized right after socket send",
      ],
      files: [
        "denial/compositor/authentication/src/authentication/home_key.rs",
        "phonewave/services/encryption/phonewave-encryption/src/main.rs",
      ],
    },
    {
      id: 1,
      short: "2. TEE Gatekeeper",
      title: "TrustZone Gatekeeper verifies the PIN and updates RPMB first",
      badge: "Hardware throttling",
      badgeTone: "emerald",
      nodes: ["pwe_daemon", "tee_workers", "gatekeeper_ta", "ufs_rpmb"],
      what: "Before touching KeyMint, phonewave-encryption verifies the PIN with hardware Gatekeeper (OP_VERIFY, challenge = 0). Inside TrustZone, Gatekeeper checks the PIN and commits the updated failure state to replay-protected UFS RPMB.",
      why: "Wrong PINs are rejected and throttled inside hardware (30 s wait from the fifth failure, escalating after further failures) before KeyMint opens any operation. On a valid PIN, Gatekeeper resets the counter and unlocks the per-user secret table in TEE RAM (empty after every reboot).",
      protects: [
        "RPMB authenticated writes: Linux root cannot reset or roll back the failure counter",
        "Wrong PINs never reach KeyMint (no KeyMint decrypt oracle)",
        "Cold-boot guard: Qualcomm keymaster64 refuses BEGIN(DECRYPT) until Gatekeeper succeeds once",
      ],
      files: [
        "phonewave/services/fingerprint/gatekeeper/gatekeeper-worker.c",
        "phonewave/services/fingerprint/goodix/keymaster-qti.c",
        "phonewave/services/fingerprint/goodix/secure-storage.c",
      ],
    },
    {
      id: 2,
      short: "3. KeyMint BEGIN",
      title: "KeyMint unwraps the hardware key blob and mints a random op_handle",
      badge: "Hardware-bound key",
      badgeTone: "violet",
      nodes: ["tee_workers", "keymint_ta", "soc_huk"],
      what: "phonewave-encryption connects to /run/phonewave-keymint/disk.sock (0600 root:root) and sends BEGIN(DECRYPT) with the opaque KeyMint key blob and 12-byte GCM nonce. Inside TrustZone, KeyMint unwraps the AES-256 key using the SoC Hardware Unique Key (HUK) and per-user secret, then returns a fresh random 64-bit op_handle.",
      why: "The raw KeyMint AES-256 key never leaves TrustZone silicon. Copying the key blob from flash gives an attacker nothing usable offline or on another phone.",
      protects: [
        "Key blob bound to SoC fuse HUK, Gatekeeper secure user ID, and OS/patch version",
        "Random 64-bit op_handle makes every decrypt operation a unique challenge",
        "Worker automatically calls ABORT on disconnect or error so TEE handles never leak",
      ],
      files: [
        "phonewave/services/keymint/disk-keymint/keymint-disk-worker.c",
        "phonewave/services/keymint/disk-keymint/keymint-qcom-qti.c",
        "phonewave/services/keymint/disk-keymint/keymint-beanpod.c",
      ],
    },
    {
      id: 3,
      short: "4. Per-Op HAT",
      title: "Gatekeeper signs a one-time Hardware Auth Token for op_handle",
      badge: "Replay protection",
      badgeTone: "amber",
      nodes: ["tee_workers", "gatekeeper_ta"],
      what: "phonewave-encryption requests a second Gatekeeper verify with challenge = op_handle. Inside TrustZone, Gatekeeper builds a 69-byte Hardware Auth Token (challenge = op_handle, user_id = SID, type = PASSWORD, timestamp) and signs it with the boot-agreed shared HMAC-SHA256 key.",
      why: "The shared HMAC key is agreed between Gatekeeper and KeyMint inside TrustZone at boot and never leaves the TEE. The signed token is valid only for this single KeyMint operation handle and this exact secure user ID.",
      protects: [
        "Shared HMAC-SHA256 key never enters normal-world Linux memory",
        "No AUTH_TIMEOUT on the key: every decrypt requires a fresh per-operation token",
        "Stale tokens or tokens for a different SID are rejected inside KeyMint (km=-26)",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/tee.rs",
        "phonewave/services/fingerprint/goodix/gatekeeper-qcomtee.c",
      ],
    },
    {
      id: 4,
      short: "5. KeyMint FINISH",
      title: "KeyMint verifies the HAT and AES-GCM decrypts the outer box",
      badge: "Authenticated unwrap",
      badgeTone: "emerald",
      nodes: ["tee_workers", "keymint_ta"],
      what: "phonewave-encryption sends FINISH(DECRYPT) with the outer ciphertext, associated data (AAD binding the domain label and key identifier), and the 69-byte HAT. KeyMint verifies the token MAC, op_handle, and SID, then decrypts and authenticates the outer AES-256-GCM ciphertext.",
      why: "Any bit flip in the ciphertext, nonce, or AAD fails GCM tag verification inside TrustZone (km=-30). Without a fresh matching HAT, KeyMint refuses (km=-26) and destroys the operation handle.",
      protects: [
        "Missing, stale, or wrong-SID tokens rejected inside TEE (km=-26)",
        "Tampered ciphertext or metadata rejected inside TEE (km=-30)",
        "Returned plaintext is still encrypted (only the inner Argon2id box, never raw K)",
      ],
      files: [
        "phonewave/services/keymint/disk-keymint/km-qti-messages.c",
        "phonewave/services/keymint/disk-keymint/keymint-selftest.c",
      ],
    },
    {
      id: 5,
      short: "6. Argon2id Inner Box",
      title: "Argon2id(PIN) opens the inner box to recover fscrypt key K",
      badge: "Defense in depth",
      badgeTone: "violet",
      nodes: ["pwe_daemon"],
      what: "Inside phonewave-encryption, the daemon runs Argon2id (128 MiB memory, 4 passes, random 16-byte salt) on the PIN and decrypts the inner AES-256-GCM box (AAD-bound to the key identifier) to recover the 64-byte fscrypt v2 master key K.",
      why: "TrustZone alone cannot open your files without the PIN, and the PIN alone cannot open your files without TrustZone. Both independent cryptographic layers must succeed.",
      protects: [
        "Guards against a hypothetical TEE vulnerability leaking the outer ciphertext",
        "Verifies recovered key identifier matches state before handing K to the kernel",
        "PIN and Argon2id-derived key are zeroized immediately after unwrap",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/store.rs",
        "phonewave/services/encryption/phonewave-encryption/src/service.rs",
      ],
    },
    {
      id: 6,
      short: "7. Kernel + UFS ICE",
      title: "Kernel installs K into UFS Inline Crypto and opens /home/<user>",
      badge: "Inline hardware crypto",
      badgeTone: "emerald",
      nodes: ["pwe_daemon", "kernel_fscrypt", "ufs_ice", "encrypted_dirs"],
      what: "phonewave-encryption loads the 64-byte key K into the Linux kernel with FS_IOC_ADD_ENCRYPTION_KEY, removes /run/phonewave-encryption/locked, and keeps K in root memory until shutdown so Settings can re-seal on a PIN change. The kernel programs K into the UFS Inline Crypto Engine (ICE).",
      why: "File contents are encrypted and decrypted at wire speed in UFS controller silicon (AES-256-XTS with inode and block IVs), and K disappears from RAM and ICE automatically on reboot or power-off.",
      protects: [
        "fscrypt v2: AES-256-XTS file contents + AES-256-CTS filenames",
        "PIN changes and account-password resets re-seal K in place with zero file re-encryption",
        "Reboot clears kernel keyring, UFS ICE keyslots, and TEE in-RAM user auth table",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/fscrypt.rs",
        "phonewave/services/encryption/phonewave-encryption/src/service.rs",
      ],
    },
  ],
  boxes: {
    heading: "What is stored on disk in /var/lib/phonewave-encryption/state",
    diskBadge: "0600 root:root",
    outerTag: "OUTER BOX · TRUSTZONE KEYMINT (AES-256-GCM)",
    outerSub:
      "Hardware key stays inside TrustZone, wrapped by the SoC Hardware Unique Key and Gatekeeper's RPMB per-user secret.",
    outerBadge: "Opaque TEE key blob",
    outerCards: [
      {
        title: "Auth gate",
        copy: "Fresh 69 B Gatekeeper HAT bound to each op_handle (no cached timeout).",
      },
      {
        title: "Context binding (AAD)",
        copy: "Authenticated against domain label plus the fscrypt key identifier.",
      },
      {
        title: "Tamper detection",
        copy: "128-bit AES-GCM tag verified inside TrustZone (km=-30 on any bit flip).",
      },
    ],
    innerTag: "INNER BOX · SOFTWARE ARGON2ID + AES-256-GCM",
    innerSub:
      "Key derived from your lock PIN with Argon2id (128 MiB RAM, 4 passes, random 16 B salt) and authenticated against the key identifier.",
    innerBadge: "Defense in depth",
    coreTag: "64-BYTE FSCRYPT V2 MASTER KEY (K)",
    coreSub:
      "Never written to disk in plaintext. Loaded straight into the kernel fscrypt keyring and UFS Inline Crypto Engine for /home/<user> and Droidloom.",
    coreBadge: "AES-256-XTS / CTS",
    recoveryTag: "OPTIONAL PARALLEL BOX · 48-DIGIT RECOVERY SEAL",
    recoveryBadge: "~159 bits entropy",
    recoveryCopy:
      "If opted in, seals the same 64-byte key K independently with Argon2id + AES-256-GCM under 48 random digits (8 groups of 6) kept off the phone, allowing recovery if a dual-booted Android or firmware update wipes TrustZone. Removable anytime with phonewave-encryption recovery-key --remove.",
    sidebarHeading: "How each piece is protected",
    protections: [
      {
        title: "Lock PIN",
        copy: "Never persisted to disk or logged; passed over Unix sockets with SO_PEERCRED checks and wiped from memory immediately after verification.",
      },
      {
        title: "Failure counter & lockout",
        copy: "Stored in UFS RPMB with monotonic hardware write counters and TEE HMAC signatures. Linux root cannot forge, edit, or roll back attempts.",
      },
      {
        title: "Hardware Auth Token (HAT)",
        copy: "69 bytes signed by Gatekeeper using the boot-agreed shared HMAC key inside TrustZone, bound to one random op_handle and secure user ID.",
      },
      {
        title: "Root-only KeyMint socket",
        copy: "/run/phonewave-keymint/disk.sock is 0600 root:root inside a 0700 directory. The worker validates SO_PEERCRED, mlocks buffers, and aborts open handles on disconnect.",
      },
      {
        title: "Dual-boot safe command allowlist",
        copy: "Only disk-key generate, begin, update, finish, abort, upgrade, and single-key delete are exposed. Destructive DELETE_ALL_KEYS is blocked so Android on the other slot stays intact.",
      },
    ],
  },
  threats: {
    heading: "Threat model & honest boundaries",
    intro:
      "Open architecture is a feature, not a weakness: security depends on the secret PIN, SoC fuses, RPMB keys, and TrustZone isolation rather than obscurity. Here is what each boundary stops, and what an unlocked bootloader still cannot prevent.",
    items: [
      {
        attack: "Offline disk copy / GPU brute-force of a 6-digit PIN",
        verdict: "Blocked by TrustZone KeyMint",
        tone: "emerald",
        mechanism:
          "The outer ciphertext in /var/lib/phonewave-encryption/state is encrypted under a hardware AES-256 key bound to the phone's SoC HUK and RPMB secret. Without this specific phone's TrustZone, the inner Argon2id ciphertext cannot even be decrypted.",
        evidence: "KeyMint key blob never exports raw key material to Linux.",
      },
      {
        attack: "Online PIN guessing + rebooting or restoring files",
        verdict: "Blocked by UFS RPMB",
        tone: "emerald",
        mechanism:
          "Gatekeeper commits failure counts and lockout timestamps to replay-protected UFS RPMB via authenticated MAC-signed frames. Rebooting or restoring /var/lib/phonewave-encryption/state cannot reset the hardware counter.",
        evidence: "Attempt 5 enforces a 30 s hardware lockout inside the TEE.",
      },
      {
        attack: "Replaying a captured Hardware Auth Token (HAT)",
        verdict: "Blocked by per-op challenge",
        tone: "emerald",
        mechanism:
          "The disk-sealing KeyMint key has no AUTH_TIMEOUT. Every decrypt requires a fresh Gatekeeper HAT signed over the random 64-bit op_handle returned by BEGIN(DECRYPT) and matching the exact secure user ID.",
        evidence: "Missing, stale, or mismatched-SID tokens fail inside KeyMint (km=-26).",
      },
      {
        attack: "Tampering with ciphertext, nonce, or state metadata",
        verdict: "Blocked by dual AES-GCM + AAD",
        tone: "emerald",
        mechanism:
          "Both the KeyMint outer box and Argon2id inner box use AES-256-GCM with associated data binding the domain label and fscrypt key identifier. Any bit flip fails authenticated decryption.",
        evidence: "Tampered outer ciphertext rejected inside KeyMint (km=-30).",
      },
      {
        attack: "Unprivileged app probing KeyMint or Gatekeeper directly",
        verdict: "Blocked by socket ACLs + SO_PEERCRED",
        tone: "emerald",
        mechanism:
          "disk.sock is 0600 root:root inside a 0700 directory; stored-handle Gatekeeper verify requires root SO_PEERCRED; account-password resets re-verify via root PAM before enrolling a new Gatekeeper identity.",
        evidence: "Enforced by both systemd socket units and worker SO_PEERCRED checks.",
      },
      {
        attack: "Dual-booted Android or firmware wiping TrustZone state",
        verdict: "Recoverable via 48-digit key",
        tone: "ice",
        mechanism:
          "If Gatekeeper's secure user ID changes or KeyMint keys are wiped, PIN unlock fails cleanly with a mismatch notice instead of silent corruption. Running phonewave-encryption recover with the off-device 48-digit key (~159 bits) unlocks K without TrustZone so you can re-seal under a new PIN.",
        evidence: "Optional offline recovery seal; removable with recovery-key --remove.",
      },
      {
        attack: "Evil maid: attacker modifies unencrypted rootfs or boot image before unlock",
        verdict: "Not blocked (unlocked bootloader)",
        tone: "amber",
        mechanism:
          "Because Linux runs on an unlocked bootloader without AVB-locked root verification, a physical attacker could modify /usr/bin/phonewave-encryption or the kernel to capture the PIN next time you type it. They still cannot read /home/<user> before you unlock.",
        evidence: "Inherent trade-off of Linux on unlocked-bootloader mobile hardware.",
      },
      {
        attack: "Root compromise while the phone is already unlocked",
        verdict: "Not blocked while unlocked",
        tone: "amber",
        mechanism:
          "Once unlocked, /home/<user> is mounted and readable by root, and phonewave-encryption holds K in root RAM until shutdown so Settings can reset the PIN with your account password. Rebooting or powering off clears K from RAM and UFS ICE.",
        evidence: "Standard Linux root boundary during an active unlocked session.",
      },
    ],
  },
  boundaries: {
    heading: "Trust boundaries at a glance",
    intro: "Each layer sees only the minimum material required for its job.",
    cols: ["Component", "Privilege / isolation", "Secret it sees", "What it can never see"],
    rows: [
      {
        component: "Denial lock screen",
        isolation: "UID 1000 (gatekeeper group)",
        sees: "Typed PIN briefly on entry",
        neverSees: "KeyMint key, fscrypt key K, disk.sock, state file",
      },
      {
        component: "phonewave-encryption",
        isolation: "Root (ProtectSystem=strict, no network)",
        sees: "PIN during unlock; K in RAM after unlock",
        neverSees: "KeyMint AES key, shared HMAC key, RPMB write key",
      },
      {
        component: "secure-storage daemon",
        isolation: "Root (opaque TEE callback listener)",
        sees: "Opaque encrypted GPFS files & signed RPMB frames",
        neverSees: "PIN, HAT, KeyMint key, K (RPMB key programming denied)",
      },
      {
        component: "KeyMint & Gatekeeper TA",
        isolation: "ARM TrustZone Secure World (EL1-S)",
        sees: "SoC HUK, RPMB secret, shared HMAC, KeyMint AES key",
        neverSees: "Never releases K directly (only unwraps inner Argon2id box)",
      },
      {
        component: "UFS RPMB & UFS ICE",
        isolation: "Dedicated flash & inline crypto silicon",
        sees: "MAC-signed RPMB counters; K loaded into ICE keyslot",
        neverSees: "RPMB ignores unsigned writes; ICE drops keys on power loss",
      },
    ],
  },
};

const ZH_SCHEMA: EncryptionSchemaData = {
  tabs: {
    flow: "1. 冷启动解锁流程",
    boxes: "2. 双层密钥封装结构",
    threats: "3. 威胁模型与诚实边界",
  },
  flow: {
    heading: "硬件级解锁分步追踪",
    intro:
      "点击任意步骤或架构图节点，查看输入的 PIN 如何穿过非特权锁屏、root 守护进程、ARM TrustZone 安全世界、UFS RPMB 与 UFS 内联加密引擎。",
    prev: "上一步",
    next: "下一步",
    columns: [
      "用户会话 (UID 1000)",
      "ROOT LINUX (SO_PEERCRED)",
      "ARM TRUSTZONE (TEE)",
      "硬件硅片存储与加密",
    ],
    wallTop: "CPU EL3",
    wallSub: "SMC 隔离墙",
    hmacLabel: "开机协商共享 HMAC 密钥",
    legend: {
      session: "用户会话",
      root: "Root 守护进程与内核",
      tee: "TrustZone (KeyMint / Gatekeeper)",
      silicon: "RPMB、SoC HUK 与 UFS ICE",
    },
    aria: "Denial Mobile TrustZone 文件夹加密四层信任边界交互式安全架构图",
    inspectorLabels: {
      what: "执行过程",
      why: "为什么这样更安全",
      protects: "生效的防护机制",
      source: "源码位置",
    },
  },
  nodes: {
    denial_lock: {
      title: "Denial 锁屏",
      lines: ["触控 PIN 键盘界面", "此时无法读取 /home"],
      foot: "UID 1000 · gatekeeper 组",
      step: 0,
    },
    encrypted_dirs: {
      title: "加密目录",
      lines: ["/home/<user>", "Droidloom Android 数据"],
      foot: "fscrypt v2 · 锁定时不可读",
      step: 6,
    },
    pwe_daemon: {
      title: "phonewave-encryption",
      lines: ["unlock.sock (0660)", "Argon2id + AES-256-GCM", "用完即清零内存"],
      foot: "Root · ProtectSystem=strict",
      step: 5,
    },
    tee_workers: {
      title: "Root TEE 工作进程",
      lines: ["gatekeeper-worker", "keymint-disk-worker", "校验 SO_PEERCRED"],
      foot: "disk.sock · 0600 root:root",
      step: 1,
    },
    kernel_fscrypt: {
      title: "内核 fscrypt",
      lines: ["FS_IOC_ADD_KEY", "inlinecrypt 挂载"],
      foot: "密钥 ID: <key-id>",
      step: 6,
    },
    gatekeeper_ta: {
      title: "Gatekeeper (TEE 内)",
      lines: ["在 TEE 内校验 PIN", "执行 RPMB 硬件限速", "解锁用户 SID 表"],
      foot: "签发 69 B HAT (HMAC)",
      step: 1,
    },
    keymint_ta: {
      title: "KeyMint (TEE 内)",
      lines: ["解封不透明密钥块", "生成随机 op_handle", "校验 HAT 签名与 SID"],
      foot: "AES-256-GCM 解密",
      step: 2,
    },
    ufs_rpmb: {
      title: "UFS RPMB",
      lines: ["防重放安全分区", "错误计数与锁定时间", "加密的用户秘密"],
      foot: "MAC 签名写入",
      step: 1,
    },
    soc_huk: {
      title: "SoC 熔丝 / HUK",
      lines: ["设备唯一根密钥", "硬件派生密钥体系"],
      foot: "永不离开安全世界",
      step: 2,
    },
    ufs_ice: {
      title: "UFS ICE 引擎",
      lines: ["AES-256-XTS 文件内容", "Inode + 块号 IV"],
      foot: "硬件内联加解密",
      step: 6,
    },
  },
  steps: [
    {
      id: 0,
      short: "1. 输入 PIN",
      title: "Denial 将输入的 PIN 发送给 phonewave-encryption",
      badge: "权限隔离边界",
      badgeTone: "ice",
      nodes: ["denial_lock", "pwe_daemon"],
      what: "开机时 /home/<user> 尚未加载密钥，/run/phonewave-encryption/locked 指示 Denial 仅显示锁屏 PIN 界面。Denial 通过 /run/phonewave-encryption/unlock.sock（0660 root:gatekeeper）发送 PIN 并立即清零本地缓冲区。",
      why: "非特权用户态永远无法读取 /var/lib/phonewave-encryption/state，无法连接 root 专属的 /run/phonewave-keymint/disk.sock（0600），也永远不会接触到 fscrypt 主密钥 K。",
      protects: [
        "Unix 套接字权限（0660）与 SO_PEERCRED 调用方身份校验",
        "PIN 绝不进入命令行参数、环境变量、磁盘或系统日志",
        "发送完成后在 Denial 内存中立即显式清零",
      ],
      files: [
        "denial/compositor/authentication/src/authentication/home_key.rs",
        "phonewave/services/encryption/phonewave-encryption/src/main.rs",
      ],
    },
    {
      id: 1,
      short: "2. TEE Gatekeeper",
      title: "TrustZone Gatekeeper 优先校验 PIN 并提交 RPMB",
      badge: "硬件级防暴力限速",
      badgeTone: "emerald",
      nodes: ["pwe_daemon", "tee_workers", "gatekeeper_ta", "ufs_rpmb"],
      what: "在接触 KeyMint 之前，phonewave-encryption 先向硬件 Gatekeeper 发起校验（OP_VERIFY，challenge = 0）。TrustZone 内的 Gatekeeper 校验 PIN 并将更新后的失败计数写入防重放的 UFS RPMB 分区。",
      why: "错误 PIN 在硬件层直接被拒绝并限速（连续错误 5 次强制等待 30 秒，后续继续递增），根本不会打开 KeyMint 会话。正确 PIN 则清零计数，并在冷启动后首次填充 TEE 内存中的用户秘密表。",
      protects: [
        "RPMB 认证写入：即使 Linux root 也无法清零或回滚错误计数",
        "错误 PIN 不会触发 KeyMint 操作（消除解密预言机）",
        "冷启动保护：高通 keymaster64 在 Gatekeeper 通过前拒绝 BEGIN(DECRYPT)",
      ],
      files: [
        "phonewave/services/fingerprint/gatekeeper/gatekeeper-worker.c",
        "phonewave/services/fingerprint/goodix/keymaster-qti.c",
        "phonewave/services/fingerprint/goodix/secure-storage.c",
      ],
    },
    {
      id: 2,
      short: "3. KeyMint BEGIN",
      title: "KeyMint 解封硬件密钥块并生成随机 op_handle",
      badge: "硬件绑定密钥",
      badgeTone: "violet",
      nodes: ["tee_workers", "keymint_ta", "soc_huk"],
      what: "phonewave-encryption 连接 root 专属的 /run/phonewave-keymint/disk.sock（0600），携带不透明的 KeyMint 密钥块和 12 字节 GCM Nonce 发送 BEGIN(DECRYPT)。TrustZone 使用 SoC 硬件唯一根密钥（HUK）与用户秘密在安全世界内解封 AES-256 密钥，并返回全新随机的 64 位 op_handle。",
      why: "KeyMint 的 AES-256 原始密钥永不离开 TrustZone 硅片。即使攻击者把闪存里的密钥块完整拷走，在离线电脑或其他手机上也完全无法解开。",
      protects: [
        "密钥块同时绑定 SoC HUK、Gatekeeper 安全用户 ID 与系统补丁版本",
        "随机 64 位 op_handle 使每次解密都拥有唯一挑战值",
        "连接断开或出错时工作进程自动发送 ABORT，避免泄露 TEE 句柄",
      ],
      files: [
        "phonewave/services/keymint/disk-keymint/keymint-disk-worker.c",
        "phonewave/services/keymint/disk-keymint/keymint-qcom-qti.c",
        "phonewave/services/keymint/disk-keymint/keymint-beanpod.c",
      ],
    },
    {
      id: 3,
      short: "4. 单次令牌 HAT",
      title: "Gatekeeper 为该 op_handle 签发一次性硬件认证令牌",
      badge: "防重放保护",
      badgeTone: "amber",
      nodes: ["tee_workers", "gatekeeper_ta"],
      what: "phonewave-encryption 以 challenge = op_handle 再次调用 Gatekeeper。TrustZone 内的 Gatekeeper 构造 69 字节硬件认证令牌（含 op_handle、安全用户 ID、密码类型与时间戳），并用开机协商的共享 HMAC-SHA256 密钥签名。",
      why: "共享 HMAC 密钥由 Gatekeeper 与 KeyMint 在开机时于 TrustZone 内部协商，永不进入 Linux。签出的令牌只对当前这一次 KeyMint 操作句柄和当前用户 ID 有效。",
      protects: [
        "共享 HMAC-SHA256 密钥永不暴露给普通世界内存",
        "密钥未设置 AUTH_TIMEOUT：每次解密都必须持有全新令牌",
        "旧令牌、缺失令牌或他人 SID 的令牌都会被 KeyMint 拒绝（km=-26）",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/tee.rs",
        "phonewave/services/fingerprint/goodix/gatekeeper-qcomtee.c",
      ],
    },
    {
      id: 4,
      short: "5. KeyMint FINISH",
      title: "KeyMint 验签 HAT 并用 AES-GCM 解开外层封盒",
      badge: "认证解封",
      badgeTone: "emerald",
      nodes: ["tee_workers", "keymint_ta"],
      what: "phonewave-encryption 发送 FINISH(DECRYPT)，传入外层密文、关联数据（AAD，绑定域标签与密钥 ID）以及 69 字节 HAT。KeyMint 验证令牌签名、op_handle 与 SID 后，执行 AES-256-GCM 认证解密。",
      why: "密文、Nonce 或 AAD 只要篡改哪怕 1 比特，TrustZone 内的 GCM 认证就会直接失败（km=-30）。没有匹配的全新 HAT，KeyMint 直接拒绝（km=-26）并销毁句柄。",
      protects: [
        "缺失、过期或 SID 不匹配的令牌在 TEE 内直接拒收（km=-26）",
        "密文或元数据被篡改在 TEE 内直接拒收（km=-30）",
        "返回的数据仍是密文（仅解开外层，内层仍受 Argon2id 保护）",
      ],
      files: [
        "phonewave/services/keymint/disk-keymint/km-qti-messages.c",
        "phonewave/services/keymint/disk-keymint/keymint-selftest.c",
      ],
    },
    {
      id: 5,
      short: "6. Argon2id 内层",
      title: "Argon2id(PIN) 解开内层封盒，还原 fscrypt 主密钥 K",
      badge: "纵深防御",
      badgeTone: "violet",
      nodes: ["pwe_daemon"],
      what: "回到 phonewave-encryption 后，守护进程用 PIN 执行 Argon2id（128 MiB 内存、4 轮迭代、16 字节随机盐）派生密钥，解开绑定密钥 ID 的内层 AES-256-GCM 密文，还原出 64 字节 fscrypt v2 主密钥 K。",
      why: "仅有 TrustZone 而不知 PIN 无法打开文件，仅有 PIN 而脱离本机 TrustZone 同样无法打开文件。两道独立的密码学防线必须同时通过。",
      protects: [
        "即便假设 TEE 出现漏洞泄露外层密文，仍受强内存硬化口令保护",
        "写入内核前核对还原出的密钥 ID 与 state 记录一致",
        "PIN 与 Argon2id 派生密钥使用后立即清零",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/store.rs",
        "phonewave/services/encryption/phonewave-encryption/src/service.rs",
      ],
    },
    {
      id: 6,
      short: "7. 内核与 UFS ICE",
      title: "内核将 K 装入 UFS 内联加密引擎并解锁 /home/<user>",
      badge: "硬件内联加密",
      badgeTone: "emerald",
      nodes: ["pwe_daemon", "kernel_fscrypt", "ufs_ice", "encrypted_dirs"],
      what: "phonewave-encryption 通过 FS_IOC_ADD_ENCRYPTION_KEY 将 64 字节密钥 K 装入 Linux 内核密钥环，删除 /run/phonewave-encryption/locked，并在本次开机期间于 root 内存中保留 K（供设置修改/重置 PIN 时重封）。内核将 K 配置到 UFS 内联加密引擎（ICE）。",
      why: "文件内容在 UFS 控制器硅片中以全速硬件内联加解密（AES-256-XTS，按 inode 与块号生成 IV）；一旦重启或关机，内存与 ICE 中的密钥自动清空。",
      protects: [
        "fscrypt v2：AES-256-XTS 文件内容加密 + AES-256-CTS 文件名加密",
        "修改 PIN 或重置密码只需原地重封 K，无需重新加密任何文件",
        "重启自动清空内核密钥环、UFS ICE 密钥槽与 TEE 内存认证表",
      ],
      files: [
        "phonewave/services/encryption/phonewave-encryption/src/fscrypt.rs",
        "phonewave/services/encryption/phonewave-encryption/src/service.rs",
      ],
    },
  ],
  boxes: {
    heading: "磁盘上 /var/lib/phonewave-encryption/state 的封装结构",
    diskBadge: "0600 root:root",
    outerTag: "外层封盒 · TRUSTZONE KEYMINT (AES-256-GCM)",
    outerSub:
      "硬件密钥常驻 TrustZone 内部，由 SoC 硬件唯一根密钥与 Gatekeeper 的 RPMB 用户秘密共同封装。",
    outerBadge: "不透明 TEE 密钥块",
    outerCards: [
      {
        title: "认证门禁",
        copy: "每次使用都必须持有绑定当前 op_handle 的全新 69 B Gatekeeper HAT（无超时缓存）。",
      },
      {
        title: "上下文绑定 (AAD)",
        copy: "将域标签与 fscrypt 密钥 ID 纳入 GCM 认证关联数据。",
      },
      {
        title: "完整性校验",
        copy: "128 位 AES-GCM 认证标签在 TrustZone 内校验（篡改即返回 km=-30）。",
      },
    ],
    innerTag: "内层封盒 · 软件 ARGON2ID + AES-256-GCM",
    innerSub:
      "由锁屏 PIN 经 Argon2id（128 MiB 内存、4 轮迭代、16 字节随机盐）派生密钥，并对密钥 ID 做 AAD 认证。",
    innerBadge: "双层纵深防御",
    coreTag: "64 字节 FSCRYPT V2 主密钥 (K)",
    coreSub:
      "永不以明文落盘。解封后直接装入内核 fscrypt 密钥环与 UFS 内联加密引擎，保护 /home/<user> 与 Droidloom 数据。",
    coreBadge: "AES-256-XTS / CTS",
    recoveryTag: "可选独立封盒 · 48 位十进制恢复密钥",
    recoveryBadge: "约 159 位熵值",
    recoveryCopy:
      "若主动开启，会用 48 位随机数字（8 组 6 位，离线保存在手机之外）通过 Argon2id + AES-256-GCM 独立封装同一份 64 字节主密钥 K。当另一槽位的 Android 或固件升级清空 TrustZone 时可据此找回数据；随时可用 phonewave-encryption recovery-key --remove 删除。",
    sidebarHeading: "每个环节如何受到保护",
    protections: [
      {
        title: "锁屏 PIN",
        copy: "永不写入磁盘或日志；经带 SO_PEERCRED 校验的 Unix 套接字传递，校验后立即清零内存。",
      },
      {
        title: "错误计数与锁定等待",
        copy: "保存在带单调写计数器与 TEE HMAC 签名的 UFS RPMB 分区。即使 Linux root 也无法伪造、篡改或回滚。",
      },
      {
        title: "硬件认证令牌 (HAT)",
        copy: "69 字节结构体，由 Gatekeeper 用 TrustZone 内开机协商的共享 HMAC 密钥签发，严格绑定单次 op_handle 与用户 SID。",
      },
      {
        title: "Root 专属 KeyMint 套接字",
        copy: "/run/phonewave-keymint/disk.sock 权限为 0600 root:root（目录 0700）。工作进程验证 SO_PEERCRED、锁定内存页并在断连时自动中止未完成操作。",
      },
      {
        title: "双系统安全命令白名单",
        copy: "工作进程仅开放磁盘密钥的生成、加解密、升级与单密钥删除；严格禁止 DELETE_ALL_KEYS，保护另一槽位原厂 Android 的密钥库。",
      },
    ],
  },
  threats: {
    heading: "威胁模型与诚实边界",
    intro:
      "公开设计不会削弱安全性：真正起保护作用的是 PIN、SoC 熔丝、RPMB 密钥与 TrustZone 硬件隔离，而非隐蔽设计。下面列出每道防线能挡住什么，以及解锁 Bootloader 的天然边界。",
    items: [
      {
        attack: "拷贝整盘镜像 / GPU 离线暴力破解 6 位 PIN",
        verdict: "被 TrustZone KeyMint 阻断",
        tone: "emerald",
        mechanism:
          "/var/lib/phonewave-encryption/state 的外层密文由绑定本机 SoC HUK 与 RPMB 秘密的硬件 AES-256 密钥加密。离开这台手机的 TrustZone，连内层 Argon2id 密文都解不出来。",
        evidence: "KeyMint 密钥块绝不向 Linux 导出原始密钥材料。",
      },
      {
        attack: "在线猜 PIN + 重启或还原 state 文件以重置次数",
        verdict: "被 UFS RPMB 阻断",
        tone: "emerald",
        mechanism:
          "Gatekeeper 通过带 MAC 签名的认证帧将错误次数与锁定时间戳写入防重放 UFS RPMB。重启手机或还原 ext4 文件无法重置硬件计数器。",
        evidence: "第 5 次错误直接在 TEE 内触发 30 秒硬件锁定。",
      },
      {
        attack: "重放截获的硬件认证令牌 (HAT)",
        verdict: "被单次随机挑战阻断",
        tone: "emerald",
        mechanism:
          "用于封装磁盘密钥的 KeyMint 密钥不带 AUTH_TIMEOUT，每次解密都需要针对 BEGIN(DECRYPT) 新生成的 64 位随机 op_handle 与确切用户 SID 现签令牌。",
        evidence: "缺失、过期或 SID 不符的令牌均在 KeyMint 内返回 km=-26。",
      },
      {
        attack: "篡改密文、Nonce 或 state 元数据",
        verdict: "被双层 AES-GCM + AAD 阻断",
        tone: "emerald",
        mechanism:
          "KeyMint 外层与 Argon2id 内层均使用 AES-256-GCM，并以 AAD 绑定域标签与 fscrypt 密钥 ID。任意比特被改都会在验签阶段失败。",
        evidence: "外层密文翻转任意 1 位即在 KeyMint 内返回 km=-30。",
      },
      {
        attack: "普通应用直接访问 KeyMint 或 Gatekeeper",
        verdict: "被套接字权限与 SO_PEERCRED 阻断",
        tone: "emerald",
        mechanism:
          "disk.sock 为 0700 目录下的 0600 root:root；Gatekeeper 读取持久化句柄的校验仅接受 root 的 SO_PEERCRED；账户密码重置由 root 通过 PAM 二次校验。",
        evidence: "由 systemd 套接字权限与工作进程 SO_PEERCRED 双重把关。",
      },
      {
        attack: "双启动原厂 Android 或固件升级清空 TrustZone 状态",
        verdict: "可用 48 位恢复密钥找回",
        tone: "ice",
        mechanism:
          "若 Gatekeeper SID 变化或 KeyMint 密钥被清空，PIN 解锁会明确报告不匹配而非静默损坏。用保存在手机外的 48 位恢复密钥（约 159 位熵）执行 phonewave-encryption recover 即可不经 TrustZone 解开主密钥 K 并重新绑定新 PIN。",
        evidence: "恢复封盒为可选项，可随时用 recovery-key --remove 删除。",
      },
      {
        attack: "“邪恶女仆”：解锁前物理篡改未加密根分区或 boot 镜像",
        verdict: "无法阻断（Bootloader 已解锁）",
        tone: "amber",
        mechanism:
          "由于主线 Linux 运行在已解锁 Bootloader 上且根分区未启用 AVB 锁定校验，获得物理接触的攻击者可替换内核或二进制，在你下次输入 PIN 时记录它。不过在你输入之前，他们依然读不到加密目录。",
        evidence: "解锁 Bootloader 的移动 Linux 设备的固有边界。",
      },
      {
        attack: "手机已经解锁后的 root 权限失守",
        verdict: "解锁期间无法阻断",
        tone: "amber",
        mechanism:
          "解锁后 /home/<user> 处于挂载可读状态，且 phonewave-encryption 会在关机前于 root 内存保留 K 以便设置重置 PIN。重启或关机后，内存与 UFS ICE 密钥立即清除。",
        evidence: "会话解锁后遵循常规 Linux root 信任边界。",
      },
    ],
  },
  boundaries: {
    heading: "各层信任边界一览",
    intro: "每个组件只接触完成自身职责所需的最小秘密。",
    cols: ["组件", "权限与隔离边界", "能接触到的秘密", "永远无法看到的秘密"],
    rows: [
      {
        component: "Denial 锁屏界面",
        isolation: "UID 1000（gatekeeper 组）",
        sees: "输入瞬间短暂持有 PIN",
        neverSees: "KeyMint 密钥、fscrypt 主密钥 K、disk.sock、state 文件",
      },
      {
        component: "phonewave-encryption",
        isolation: "Root（ProtectSystem=strict，无网络）",
        sees: "解锁时的 PIN；解锁后在内存中保留 K",
        neverSees: "KeyMint AES 密钥、共享 HMAC 密钥、RPMB 写密钥",
      },
      {
        component: "secure-storage 守护进程",
        isolation: "Root（透明 TEE 存储回调）",
        sees: "不透明的加密 GPFS 文件与已签名 RPMB 帧",
        neverSees: "PIN、HAT、KeyMint 密钥、K（且禁止烧写 RPMB 密钥）",
      },
      {
        component: "KeyMint 与 Gatekeeper TA",
        isolation: "ARM TrustZone 安全世界（EL1-S）",
        sees: "SoC HUK、RPMB 用户秘密、共享 HMAC、KeyMint AES 密钥",
        neverSees: "永远不直接接触明文 K（仅负责解开外层，内层仍由 Argon2id 加密）",
      },
      {
        component: "UFS RPMB 与 UFS ICE",
        isolation: "独立安全闪存与硬件内联加解密引擎",
        sees: "带 MAC 签名的 RPMB 计数；装入 ICE 密钥槽的 K",
        neverSees: "RPMB 拒绝未签名写入；ICE 断电即丢弃密钥",
      },
    ],
  },
};

export function getEncryptionSchema(locale: Locale): EncryptionSchemaData {
  return locale === "zh-CN" ? ZH_SCHEMA : EN_SCHEMA;
}
