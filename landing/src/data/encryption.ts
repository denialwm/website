import type { Locale } from "../i18n/utils";

export interface EncItem {
  title: string;
  copy: string;
}

export interface EncStrength extends EncItem {
  value: string;
}

export interface EncStage extends EncItem {
  label: string;
}

export interface EncryptionPageCopy {
  hero: {
    kicker: string;
    title: string;
    accent: string;
    lede: string;
    status: string;
    protectedCta: string;
    manualCta: string;
    sourceCta: string;
  };
  covered: {
    eyebrow: string;
    heading: string;
    intro: string;
    encryptedTitle: string;
    encrypted: EncItem[];
    plainTitle: string;
    plainNote: string;
    plain: EncItem[];
  };
  strength: {
    eyebrow: string;
    heading: string;
    items: EncStrength[];
  };
  when: {
    eyebrow: string;
    heading: string;
    stages: EncStage[];
    noPin: string;
  };
  phones: {
    eyebrow: string;
    heading: string;
    items: EncItem[];
    androidTitle: string;
    androidCopy: string;
    manualCta: string;
  };
  details: {
    eyebrow: string;
    heading: string;
    cols: [string, string];
    rows: EncItem[];
  };
  closing: {
    heading: string;
    copy: string;
    encryptionCta: string;
    keymintCta: string;
    mobileCta: string;
  };
}

const EN: EncryptionPageCopy = {
  hero: {
    kicker: "Denial Mobile · Encryption",
    title: "Your data, locked with ",
    accent: "your PIN.",
    lede: "After a restart, nothing personal on the phone can be read until you type your lock PIN. The key that opens it is sealed twice, by the phone's TrustZone, the secure part of the chip, and by your PIN: it opens only on this phone, and only with your PIN.",
    status: "In testing on the OnePlus 12R and the Motorola Edge 70.",
    protectedCta: "What is protected",
    manualCta: "Manual",
    sourceCta: "Source",
  },
  covered: {
    eyebrow: "What is protected",
    heading: "Everything personal.",
    intro: "These are encrypted on the phone's storage. Without your PIN they read as noise, file names included.",
    encryptedTitle: "Encrypted with your PIN",
    encrypted: [
      {
        title: "Your files",
        copy: "Everything in your home folder: documents, photos, downloads, app settings and browser data.",
      },
      {
        title: "Android apps",
        copy: "Every app in Droidloom with its data: accounts, chats, photos and files.",
      },
      {
        title: "Messages and calls",
        copy: "Your SMS, MMS pictures and call log.",
      },
      {
        title: "What comes while locked",
        copy: "SMS, delivery reports and missed calls that come before the PIN are sealed as they arrive, with a key only the unlocked phone has. They show once you type it.",
      },
      {
        title: "Wi-Fi",
        copy: "Saved networks and their passwords.",
      },
      {
        title: "Bluetooth",
        copy: "Paired devices and their keys.",
      },
      {
        title: "Fingerprints",
        copy: "What the phone keeps about your enrolled fingers.",
      },
      {
        title: "System log",
        copy: "What the system and Android write in the log, which can name apps, networks and people. A start where nobody types the PIN keeps its log in memory only.",
      },
    ],
    plainTitle: "Not encrypted",
    plainNote: "Nothing personal, or needed before the PIN:",
    plain: [
      {
        title: "The system",
        copy: "Denial, Android's base and the programs you install: the same on every phone.",
      },
      {
        title: "Phone settings",
        copy: "Language, time zone, the phone's name and your account name.",
      },
      {
        title: "Switches",
        copy: "On or off settings such as mobile data and Wi-Fi location.",
      },
      {
        title: "Battery history",
        copy: "For each hour, how long the screen was on, asleep or charging.",
      },
      {
        title: "File sizes and dates",
        copy: "How many files there are, their sizes and dates, as on Android. Their contents and names are encrypted.",
      },
      {
        title: "Messages waiting",
        copy: "That something came while the phone was locked, and when. Never who sent it or what it says.",
      },
    ],
  },
  strength: {
    eyebrow: "How strong",
    heading: "What each part holds.",
    items: [
      {
        value: "512-bit key",
        title: "One random key for your data",
        copy: "64 random bytes encrypt every protected folder: contents with AES-256-XTS, names with AES-256-CTS. The phone's storage chip does the work at full speed.",
      },
      {
        value: "2 seals",
        title: "This phone and your PIN, both",
        copy: "The key is stored sealed twice: by an AES-256 key inside TrustZone that never leaves the chip, and by your PIN through Argon2id, 128 MiB of memory and 4 passes for every try. Opening it takes this phone and your PIN.",
      },
      {
        value: "30 s",
        title: "Guesses only on this phone, slowly",
        copy: "TrustZone checks every PIN and counts the wrong ones where a restart or a restored backup cannot reset them. From the fifth wrong PIN it makes you wait 30 seconds, then longer. A copy of the storage opens nowhere else.",
      },
      {
        value: "159 bits",
        title: "Optional recovery key",
        copy: "48 digits you keep off the phone. They open your data without TrustZone, if Android or a firmware update clears it. Setup offers one; without it, only your PIN opens the data.",
      },
    ],
  },
  when: {
    eyebrow: "When it is open",
    heading: "Locked at every start.",
    stages: [
      {
        label: "Off or restarted",
        title: "Locked",
        copy: "The phone shows the time and a PIN pad. Messages still come in, sealed. Wi-Fi and Bluetooth wait for the PIN.",
      },
      {
        label: "You type the PIN",
        title: "Open",
        copy: "TrustZone checks it and the key goes to the storage chip. Your session starts, Wi-Fi joins, and what came meanwhile shows.",
      },
      {
        label: "Until it turns off",
        title: "Open behind the lock screen",
        copy: "As on Android, your data stays open while the phone runs, and the lock screen guards it. Turning the phone off or restarting it locks the data again.",
      },
    ],
    noPin: "Without a lock PIN the data opens by itself at start. Set a PIN in Settings to lock it.",
  },
  phones: {
    eyebrow: "Which phones",
    heading: "Where the key is kept.",
    items: [
      {
        title: "In TrustZone",
        copy: "The OnePlus 12R and the Motorola Edge 70, in testing. Settings says the phone is protected by a hardware-backed key.",
      },
      {
        title: "Under the PIN alone",
        copy: "Phones whose TrustZone Denial does not use yet. Setup says so and asks before it encrypts; a longer PIN makes the seal stronger.",
      },
      {
        title: "Not encrypted",
        copy: "A phone set up without encryption, or installed before it was on. Settings shows it in red, and the manual says how to encrypt it.",
      },
    ],
    androidTitle: "Android on the other slot",
    androidCopy: "Where Denial keeps its key in TrustZone, an Android on the phone's other slot may no longer unlock its own data. Back it up before you install Denial.",
    manualCta: "Read the manual",
  },
  details: {
    eyebrow: "Technical details",
    heading: "The parts, for the curious.",
    cols: ["Part", "How"],
    rows: [
      {
        title: "Folders",
        copy: "fscrypt v2, one master key for every protected folder: AES-256-XTS for contents, AES-256-CTS for names, through the UFS inline crypto engine.",
      },
      {
        title: "Master key",
        copy: "64 random bytes. The kernel holds it while the phone runs; it is never written plain, and a restart clears it.",
      },
      {
        title: "TrustZone seal",
        copy: "A KeyMint AES-256-GCM key bound to the chip. Each unlock needs a one-time Gatekeeper token for that very operation.",
      },
      {
        title: "PIN seal",
        copy: "Argon2id (128 MiB, 4 passes, 16-byte salt), then AES-256-GCM, inside the TrustZone seal.",
      },
      {
        title: "Wrong PINs",
        copy: "Counted by Gatekeeper in RPMB, the storage's replay-protected area: 30 seconds from the fifth, longer after.",
      },
      {
        title: "Messages while locked",
        copy: "Each one sealed to an X25519 public key (XSalsa20-Poly1305). The private key lives in the encrypted message store.",
      },
      {
        title: "Recovery key",
        copy: "Optional: 48 random digits through Argon2id and AES-256-GCM, a seal of its own beside the others.",
      },
      {
        title: "Services",
        copy: "phonewave-encryption holds the key. Packages list the folders they keep under it, and their services start after the PIN.",
      },
    ],
  },
  closing: {
    heading: "Read every line of it.",
    copy: "phonewave-encryption, the TrustZone clients and their tests are open source in Phonewave.",
    encryptionCta: "phonewave-encryption",
    keymintCta: "disk-keymint",
    mobileCta: "Denial Mobile",
  },
};

const ZH: EncryptionPageCopy = {
  hero: {
    kicker: "Denial Mobile · 加密",
    title: "你的数据，由",
    accent: "你的 PIN 锁住。",
    lede: "手机重启后，在你输入锁屏 PIN 之前，手机上任何个人数据都无法读取。打开它的密钥被封装了两次：一次由手机芯片中的安全区域 TrustZone 封装，一次由你的 PIN 封装。它只能在这台手机上、且只能用你的 PIN 打开。",
    status: "正在 OnePlus 12R 和 Motorola Edge 70 上测试。",
    protectedCta: "保护哪些内容",
    manualCta: "手册",
    sourceCta: "源代码",
  },
  covered: {
    eyebrow: "保护哪些内容",
    heading: "所有个人数据。",
    intro: "以下内容在手机存储上是加密的。没有你的 PIN，它们只是一堆杂乱的数据，连文件名也看不到。",
    encryptedTitle: "用你的 PIN 加密",
    encrypted: [
      {
        title: "你的文件",
        copy: "主目录中的一切：文档、照片、下载内容、应用设置和浏览器数据。",
      },
      {
        title: "Android 应用",
        copy: "Droidloom 中的每个应用及其数据：账户、聊天、照片和文件。",
      },
      {
        title: "短信和通话",
        copy: "你的短信、彩信图片和通话记录。",
      },
      {
        title: "锁定期间收到的内容",
        copy: "输入 PIN 之前收到的短信、送达报告和未接来电会在到达时立即加密封存，只有解锁后的手机持有打开它们的密钥。输入 PIN 后即可看到。",
      },
      {
        title: "Wi-Fi",
        copy: "已保存的网络及其密码。",
      },
      {
        title: "蓝牙",
        copy: "已配对的设备及其密钥。",
      },
      {
        title: "指纹",
        copy: "手机保存的已录入手指的数据。",
      },
      {
        title: "系统日志",
        copy: "系统和 Android 写入日志的内容，其中可能包含应用、网络和联系人的名字。如果开机后无人输入 PIN，这次的日志只保存在内存中。",
      },
    ],
    plainTitle: "不加密",
    plainNote: "不含个人数据，或在输入 PIN 之前就需要：",
    plain: [
      {
        title: "系统本身",
        copy: "Denial、Android 基础系统和你安装的程序：每台手机上都一样。",
      },
      {
        title: "手机设置",
        copy: "语言、时区、手机名称和你的账户名。",
      },
      {
        title: "开关",
        copy: "移动数据、Wi-Fi 定位等开关类设置。",
      },
      {
        title: "电池记录",
        copy: "每小时屏幕亮着、休眠或充电的时长。",
      },
      {
        title: "文件大小和日期",
        copy: "文件的数量、大小和日期，与 Android 相同。文件内容和文件名都是加密的。",
      },
      {
        title: "待处理的消息",
        copy: "锁定期间有内容到达，以及到达的时间。发件人和内容永远不会暴露。",
      },
    ],
  },
  strength: {
    eyebrow: "有多强",
    heading: "每一层能挡住什么。",
    items: [
      {
        value: "512 位密钥",
        title: "一把随机密钥保护你的数据",
        copy: "64 个随机字节加密所有受保护的文件夹：内容使用 AES-256-XTS，文件名使用 AES-256-CTS。由手机存储芯片全速完成。",
      },
      {
        value: "2 层封装",
        title: "这台手机和你的 PIN，缺一不可",
        copy: "密钥被封装两次保存：一次由 TrustZone 内永不离开芯片的 AES-256 密钥封装，一次由你的 PIN 经 Argon2id 封装，每次尝试都要 128 MiB 内存和 4 轮计算。打开它需要这台手机和你的 PIN。",
      },
      {
        value: "30 秒",
        title: "只能在这台手机上慢慢猜",
        copy: "TrustZone 检查每一次输入的 PIN，并把错误次数记在重启或恢复备份都无法清零的地方。从第五次输错开始，需要等待 30 秒，之后更久。存储的副本在其他任何地方都打不开。",
      },
      {
        value: "159 位",
        title: "可选的恢复密钥",
        copy: "48 位数字，保存在手机之外。如果 Android 或固件更新清空了 TrustZone，它可以不经 TrustZone 打开你的数据。设置向导会提供；不创建的话，只有你的 PIN 能打开数据。",
      },
    ],
  },
  when: {
    eyebrow: "何时打开",
    heading: "每次开机都会锁定。",
    stages: [
      {
        label: "关机或重启后",
        title: "锁定",
        copy: "手机只显示时间和 PIN 键盘。短信照常接收，并被加密封存。Wi-Fi 和蓝牙等待 PIN。",
      },
      {
        label: "输入 PIN",
        title: "打开",
        copy: "TrustZone 检查 PIN，密钥交给存储芯片。你的会话启动，Wi-Fi 连接，期间收到的内容随即显示。",
      },
      {
        label: "直到关机",
        title: "在锁屏之后保持打开",
        copy: "和 Android 一样，手机运行期间数据保持打开，由锁屏守护。关机或重启后，数据再次锁定。",
      },
    ],
    noPin: "没有设置锁屏 PIN 时，数据在开机时自动打开。在设置中设置 PIN 即可锁定。",
  },
  phones: {
    eyebrow: "哪些手机",
    heading: "密钥保存在哪里。",
    items: [
      {
        title: "保存在 TrustZone 中",
        copy: "OnePlus 12R 和 Motorola Edge 70，正在测试。设置中会显示这台手机受硬件密钥保护。",
      },
      {
        title: "仅由 PIN 保护",
        copy: "Denial 暂未使用其 TrustZone 的手机。设置向导会说明这一点，并在加密前征求你的同意；PIN 越长，封装越强。",
      },
      {
        title: "未加密",
        copy: "设置时未启用加密，或在加密功能推出之前安装的手机。设置会用红色提示，手册介绍了如何加密。",
      },
    ],
    androidTitle: "另一个槽位上的 Android",
    androidCopy: "当 Denial 把密钥保存在 TrustZone 中时，手机另一个槽位上的 Android 可能无法再解锁自己的数据。安装 Denial 之前请先备份。",
    manualCta: "阅读手册",
  },
  details: {
    eyebrow: "技术细节",
    heading: "给好奇的你。",
    cols: ["部分", "实现方式"],
    rows: [
      {
        title: "文件夹",
        copy: "fscrypt v2，所有受保护的文件夹共用一把主密钥：内容 AES-256-XTS，文件名 AES-256-CTS，由 UFS 内联加密引擎完成。",
      },
      {
        title: "主密钥",
        copy: "64 个随机字节。手机运行期间由内核持有；从不以明文写入存储，重启即清除。",
      },
      {
        title: "TrustZone 封装",
        copy: "与芯片绑定的 KeyMint AES-256-GCM 密钥。每次解锁都需要 Gatekeeper 为这一次操作签发的一次性令牌。",
      },
      {
        title: "PIN 封装",
        copy: "Argon2id（128 MiB、4 轮、16 字节盐），再经 AES-256-GCM，位于 TrustZone 封装之内。",
      },
      {
        title: "输错 PIN",
        copy: "由 Gatekeeper 记录在存储的防重放区域 RPMB 中：从第五次起等待 30 秒，之后更久。",
      },
      {
        title: "锁定期间的消息",
        copy: "每条都用 X25519 公钥封存（XSalsa20-Poly1305）。私钥保存在加密的消息库中。",
      },
      {
        title: "恢复密钥",
        copy: "可选：48 位随机数字，经 Argon2id 和 AES-256-GCM，独立于其他封装。",
      },
      {
        title: "服务",
        copy: "phonewave-encryption 持有密钥。软件包列出它们放在密钥之下的文件夹，相关服务在输入 PIN 后启动。",
      },
    ],
  },
  closing: {
    heading: "每一行代码都可以查看。",
    copy: "phonewave-encryption、TrustZone 客户端及其测试都在 Phonewave 中开源。",
    encryptionCta: "phonewave-encryption",
    keymintCta: "disk-keymint",
    mobileCta: "Denial Mobile",
  },
};

export function getEncryptionCopy(locale: Locale): EncryptionPageCopy {
  return locale === "zh-CN" ? ZH : EN;
}
