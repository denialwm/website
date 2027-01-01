---
title: 安装到手机
weight: 27
prev: mobile-and-tablets
next: configuration
---

Denial Mobile 通过一个镜像安装，所有手机和平板共用同一个镜像：Arch Linux ARM，
加上 Denial、手机应用和 [Droidloom](../droidloom/)。每台设备只需要再加上自己的
boot 镜像，里面是它的内核。

安装会替换所安装槽位上的 Android。请先备份想保留的内容。保留在另一个槽位上的
Android 也可能失去它的加密数据：安装前请先阅读[加密与 Android](#encryption-and-android)。

## 设备

| 设备 | boot 镜像 | 测试所用的原厂固件 | bootloader 的 fastboot 能否写入 `boot` 和 `init_boot` | 维护者 |
| --- | --- | --- | :---: | --- |
| RedMagic 11 Pro | [nx809j-boot-688.zip](https://packages.denialwm.org/images/boot/nx809j/nx809j-boot-688.zip) | `Kaanapali.LA.1.0.r1-00850-STD.PROD-1.124266.75` | 否 | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Pad 4 | [iceland-boot-630.zip](https://packages.denialwm.org/images/boot/iceland/iceland-boot-630.zip) | `Kaanapali.LA.1.0.r1-00975-STD.PROD-1` | 是 | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus 12R | [aston-boot-623.zip](https://packages.denialwm.org/images/boot/aston/aston-boot-623.zip) | `Kailua.LA.1.0.r1-02022-STD.PROD-1` | 是 | [Doctor Logix](https://github.com/doctorlogix) |
| Motorola Edge 70 | [roadstr-boot-625.zip](https://packages.denialwm.org/images/boot/roadstr/roadstr-boot-625.zip) | `W1WR36.39-115` | 是 | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Nord CE 2 5G | [ivan-boot-597.zip](https://packages.denialwm.org/images/boot/ivan/ivan-boot-597.zip) | `IV2201_11_A.13` | 是，仅 `boot` | [Doctor Logix](https://github.com/doctorlogix) |
| Xiaomi Redmi Note 11 Pro+ 5G | [pissarro-boot-598.zip](https://packages.denialwm.org/images/boot/pissarro/pissarro-boot-598.zip) | `V816.0.15.0.TKTEUXM` | 是，仅 `boot` | [Doctor Logix](https://github.com/doctorlogix) |
| Xiaomi 11T Pro | [vili-boot-596.zip](https://packages.denialwm.org/images/boot/vili/vili-boot-596.zip) | `V14.0.18.0.TKDEUXM` | 是，仅 `boot` | [Doctor Logix](https://github.com/doctorlogix) |
| Lenovo Idea Tab Pro | [tb373fu-boot-580-restart.zip](https://packages.denialwm.org/images/boot/tb373fu/tb373fu-boot-580-restart.zip) | `TB373FU_ROW_OPEN_USER_M21.814_A16_ZUI_17.5.10.057_ST_260311` | 是 | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Pad 3 | [erhai-boot-165.zip](https://packages.denialwm.org/images/boot/erhai/erhai-boot-165.zip) | `Pakala.LA.1.0.r1-01218-STD.PROD-1` | 是 | [amenyxia](https://github.com/amenyxia) |
| Google Pixel 6 | [oriole-boot-ec255f09.zip](https://packages.denialwm.org/images/boot/oriole/oriole-boot-ec255f09.zip) | `CP1A.260405.005` | 是，仅 `boot` | [noswad](https://github.com/TheNoswad) |
| Motorola Edge 40 Pro | [rtwo-boot-aa414231-b24b025.zip](https://packages.denialwm.org/images/boot/rtwo/rtwo-boot-aa414231-b24b025.zip) | `W1TRS36H.56-13-1-4` | 是 | [noneuclidianliquid](https://github.com/kriscrossapplesauce2004) |
| Motorola Moto G42 | [hawao-boot-1.zip](https://packages.denialwm.org/images/boot/hawao/hawao-boot-1.zip) | `T2SES33.73-23-2-15` | 是，仅 `boot` | [absurd_thewired](https://github.com/polhdez) |

维护者把该设备带到 Linux Perpetua，并负责它的 boot 镜像。

[设备列表](https://denialwm.org/mobile.html#devices)中的其他设备会在镜像发布后
加入此表。

## 下载

| 文件 | 内容 |
| --- | --- |
| [denial-mobile-2026.12.20.zip](https://packages.denialwm.org/images/denial-mobile-2026.12.20.zip)（2.4 GB） | `userdata.img`，系统；`init_boot.img`，所有手机共用的安装程序；`flash.sh`；`SHA256SUMS` |
| 上表中你的设备的 boot 镜像 | `boot.img`，内核；`SHA256SUMS` |

每个下载旁边都有一个 `.sha256` 文件。先校验下载，解压，再校验里面的文件：

```console
sha256sum -c denial-mobile-2026.12.20.zip.sha256
unzip denial-mobile-2026.12.20.zip
cd denial-mobile-2026.12.20 && sha256sum -c SHA256SUMS
```

电脑上还需要 Android platform tools 里的 `fastboot`。

## 开始之前

有两件事需要你自己完成，本指南不涉及：

1. 解锁手机的 bootloader。
2. 把 `boot.img` 写入当前活动槽位的 `boot`，把 `init_boot.img` 写入它的
   `init_boot`。

Google Pixel 6、OnePlus Nord CE 2 5G、Xiaomi Redmi Note 11 Pro+ 5G、
Xiaomi 11T Pro 和 Motorola Moto G42 没有 `init_boot` 分区。它们的 `boot.img` 已经包含安装程序，
所以只写入 `boot.img`，不需要 `init_boot.img`。

如果手机自带的 bootloader 能通过 fastboot 写入这两个分区，上表会注明，命令是：

```console
fastboot flash boot boot.img
fastboot flash init_boot init_boot.img
fastboot reboot
```

在 Google Pixel 6、OnePlus Nord CE 2 5G、Xiaomi Redmi Note 11 Pro+ 5G、
Xiaomi 11T Pro 和 Motorola Moto G42 上，省略 `init_boot` 那一行。

名称里不带槽位时，`fastboot` 写入当前活动槽位，也就是手机启动所用的那个。只有
想把 Denial 装到另一个槽位时，才需要写明（`boot_a`、`boot_b`）。

如果不能，例如 RedMagic 11 Pro，就需要用厂商自己的刷写方式写入。这只需要做
一次：之后的内核通过 Denial 的安装程序写入（见[更新](#更新)）。

{{< callout type="warning" >}}
**Lenovo Idea Tab Pro（TB373FU）：** 有些解锁教程会把 bootloader 分区 `lk`
换成中国版 TB375FC 的 `lk`。解锁之后，请先刷回 TB373FU 自己的原厂 `lk`，再写入
其他内容。如果保留中国版的 `lk`，平板能进入 fastboot，但无法启动任何系统：屏幕
会显示“当前系统版本与硬件不匹配，无法开机”，然后关机。只使用适用于 TB373FU 的
`lk`，最好取自平板当前所用的固件：刷错 `lk` 后，平板可能再也无法进入 fastboot。
{{< /callout >}}

手机需要保留原厂固件。内核从手机的原厂分区加载基带、音频和传感器固件；上表
列出了每个 boot 镜像测试时所用的原厂版本。固件版本不同时，手机照常启动，并
提示测试所用的版本；缺少必需文件时，手机停在安装界面，并提示应刷入哪个版本。

## 安装界面

`init_boot.img` 是一个小程序，手机每次启动时都会先运行它，早于任何系统。它
先在 `denial`、再在 `userdata` 上查找已安装的 Denial 系统并启动它。出现以下
情况时，它会停在安装界面：

- 还没有安装系统，也就是刚写入两个镜像之后的状态；
- 手机启动时按住任一音量键，从 bootloader 的标志出现一直按到界面出现。

界面上显示手机名称、停在这里的原因，以及安装命令。界面显示期间，手机通过 USB
响应 `fastboot`，并且只接受以下命令：

| 命令 | 作用 |
| --- | --- |
| `fastboot flash userdata userdata.img` | 写入系统（有 `denial` 分区时用 `denial` 代替 `userdata`） |
| `fastboot flash package FILE.pkg.tar.zst` | 存入一个软件包，系统下次启动时安装 |
| `fastboot flash ssh-key KEY.pub` | 为你的账户存入一个 SSH 公钥 |
| `fastboot flash boot boot.img` | 把内核写入手机启动所用的槽位 |
| `fastboot flash init_boot init_boot.img` | 把安装程序自身写入该槽位 |
| `fastboot oem restore boot` | 还原被[内核更新](#kernel-updates)替换的内核（启动程序用 `init_boot`） |
| `fastboot reboot` | 离开安装界面 |

除此之外它不写入任何东西：不改动分区表，也不改动另一个槽位。只有在这里，
`fastboot getvar denial-install` 才会回答 `yes`，据此可以把这个界面和 bootloader
自带的 fastboot 区分开。

## 安装

启动手机。两个镜像就位且尚未安装系统时，手机会停在安装界面，通过 USB 等待
fastboot。

在 Linux 和 macOS 上，在解压后的文件夹里运行：

```console
sh flash.sh
```

也可以在任何系统上自己运行命令：

```console
fastboot flash userdata userdata.img
fastboot reboot
```

{{< callout type="warning" >}}
写入 `userdata` 会清除 Android 的数据。如果手机上有名为 `denial` 的分区，系统
会装到那里（`fastboot flash denial userdata.img`），`userdata` 保持不变；
`flash.sh` 会自动选择。
{{< /callout >}}

### Google 应用

镜像已包含 Play 商店和 Play 服务：Android 第一次启动时 Droidloom 会启用它们，
之后 `sudo pacman -Syu` 会保持更新。无需另外刷入任何内容。

### SSH 密钥

手机上的 SSH 只接受密钥，而镜像里没有任何密钥。离开安装界面之前，把你的公钥
交给它：

```console
fastboot flash ssh-key ~/.ssh/id_ed25519.pub
fastboot reboot
```

密钥会交给你在设置向导中创建的账户，此后通过 USB 线可以用
`ssh 你的用户名@10.77.71.2` 登录，也可以用手机在 Wi-Fi 上的地址。没有密钥时，
唯一的入口是手机自己的屏幕。之后也可以用同样的方式添加：启动时按住音量键，
刷入密钥，重启。

## 首次启动

手机重启后进入设置向导：语言、Wi-Fi、时区、姓名和密码、锁屏 PIN、手机名称、
恢复密钥（如果你需要），以及指纹（如果手机有指纹传感器）。向导结束后，Android
随你的会话一起启动。

你的账户可以用自己的密码执行 `sudo`。

和任何手机一样，你的主目录和 Android 的数据从首次启动起就用锁屏 PIN 加密：重启后，
在你输入 PIN 之前，手机只显示时间和 PIN 键盘。手机自己的数据也在同一把密钥之下：
Wi-Fi 网络、蓝牙配对、指纹、短信、通话记录和系统日志。所以重启后，手机要等你输入
PIN 才会连接 Wi-Fi；在此之前收到的短信会加密保存，输入 PIN 后显示。没有设置 PIN 时，它们在启动时自动
解锁，直到你设置 PIN。如果 Denial 不支持这台手机的 TrustZone，设置向导会在加密
前提醒你只有 PIN 保管密钥，并征求你的同意。如果加密无法工作，设置向导会告诉你，
并询问是重试还是不加密继续；之后设置会用红色提示这一点，[加密现有安装](#encrypt-an-existing-install)
介绍了之后如何加密。[加密页面](https://denialwm.org/zh-cn/mobile/encryption/)
详细列出了保护哪些内容以及强度如何。

## 加密与 Android {#encryption-and-android}

{{< callout type="warning" >}}
在手机上使用 Denial 可能会破坏这台手机上 Android 的加密。在 Denial 支持手机
TrustZone（芯片中的安全部分）的设备上，它把锁屏 PIN 和你文件夹的密钥保存在
那里，也就是 Android 保存自己密钥的地方。之后，手机另一个槽位上的 Android
可能再也无法解锁它的数据：安装 Denial 之前请先备份。
{{< /callout >}}

反过来也一样：Android 或固件更新可能清除 Denial 保存在 TrustZone 中的内容，
此后 PIN 就无法再打开你的文件夹。恢复密钥可以不经过 TrustZone 打开它们。
设置向导会提供恢复密钥，跳过则不会生成；任何拿到它的人都能打开你的数据，所以
不要它也是合理的选择。之后要生成一个：

```console
sudo phonewave-encryption recovery-key
```

它会显示 48 位数字：把它们写下来，保存在手机以外的地方。PIN 失效时，通过 SSH
运行 `sudo phonewave-encryption recover` 并输入它们。

## 加密现有安装 {#encrypt-an-existing-install}

在加密功能启用之前安装的手机，或设置时没有加密的手机，你的主目录和 Android 的
数据仍是明文，设置会在“锁屏和安全”下用红色提示。加密它们需要移动这些数据，
通过 SSH 进行：

1. 检查空间。移动时会先复制每个文件夹，再删除原文件夹，所以手机需要与这两个
   文件夹一样大的可用空间：

   ```console
   sudo du -sh /home/你的用户名 /var/lib/droidloom/users/$(id -u)
   df -h /
   ```

2. 如果是 2026-12-19 之前的安装，先在 `/etc/fstab` 中给 `/` 的选项加上
   `inlinecrypt` 并重启，让手机自己的加密引擎完成工作。然后给文件系统加上加密
   所需的功能：

   ```console
   sudo tune2fs -O encrypt,stable_inodes $(findmnt -no SOURCE /)
   ```

3. 设置密钥，除非 `sudo phonewave-encryption status` 已经显示设置过。如果
   Denial 不支持这台手机的 TrustZone，它会先询问是否只用 PIN 保管密钥；然后让你
   输入两次锁屏 PIN（没有 PIN 就留空），并询问是否需要恢复密钥：

   ```console
   sudo phonewave-encryption setup
   ```

4. 把文件夹移到密钥之下。在 `/` 中运行，并且不要在主目录中打开其他会话：复制
   期间它会停止 Denial 和 Android，检查每一个文件，并把每个原文件夹以 `.plain`
   保留在旁边。

   ```console
   cd /
   sudo phonewave-encryption migrate /home/你的用户名 /var/lib/droidloom/users/$(id -u)
   ```

5. 等手机像以前一样启动、你的文件都在之后，删除明文副本：

   ```console
   sudo phonewave-encryption finish /home/你的用户名 /var/lib/droidloom/users/$(id -u)
   ```

   在此之前，`sudo phonewave-encryption rollback 文件夹` 可以恢复原文件夹。

6. 把手机自己的数据也移到密钥之下：Wi-Fi 网络、蓝牙配对、指纹、短信和系统日志。
   重启后的第一次解锁会自动完成；要现在完成：

   ```console
   sudo phonewave-encryption protect
   ```

## 更新

系统的更新方式与任何 Arch Linux 相同：

```console
sudo pacman -Syu
```

这会更新 Denial、应用、Droidloom 和设备服务。内核和启动程序（`init_boot`，所有
手机共用的安装程序）不会这样更新：写入它们是手机唯一可能无法挺过的更改，所以
是否更新、何时更新由你决定。

### 内核更新 {#kernel-updates}

打开**软件包**，进入**更新**。带有手机名称的那一行会打开手机的页面：它运行的
Linux 版本和构建日期、它装有的内核和启动程序、可用的更新、保留以便还原的版本，
以及较旧的版本。有更新时，软件包也会通知你。选择**更新**，阅读它的风险说明，
输入密码，写入完成后重启。

软件包在写入任何东西之前，都会按照 Denial 签名的列表校验更新，并保留手机当前
运行版本的副本。Denial 在新版本上运行一分钟后，更新即被保留。如果连续三次未能
启动 Denial，手机会自动还原保留的版本，软件包也会告诉你。随时都可以用**还原**
放回保留的版本。

完全无法启动的内核无法这样捕获。手机启动时按住任一音量键进入安装界面，然后按
两次**音量加**还原保留的内核，或按两次**音量减**还原保留的启动程序；通过 USB，
`fastboot oem restore boot` 或 `fastboot oem restore init_boot` 效果相同。如果
连安装界面也无法进入，请用 bootloader 自带的 fastboot 写入一个确认可用的 boot
镜像。RedMagic 11 Pro 的 bootloader 无法写入 boot 镜像，因此启动程序完全无法运行
时只能通过 EDL 恢复；软件包会在这类更新前提醒你。

### 手动更新

上表中的 boot 镜像也可以手动写入：下载你的设备的新 boot 镜像，然后在手机启动时
按住任一音量键，从 bootloader 的标志出现一直按到安装界面出现。接着运行：

```console
fastboot flash boot boot.img
fastboot reboot
```

安装界面的 fastboot 在所有手机上都能写入 `boot`，以及手机上有的 `init_boot`，
包括 bootloader 自身不能写入的手机。它始终写入手机启动所用的槽位，并拒绝写入另一个槽位。

在 Xiaomi Redmi Note 11 Pro+ 5G 上，Linux 启动后 `boot` 分区处于写保护状态，
因此软件包只显示命令而不直接写入：更新内核时需要进入手机自带的 bootloader
fastboot（关机状态下按住**电源键 + 音量减**，或在系统中执行
`sudo reboot bootloader`），使用 `fastboot flash boot boot.img` 刷入，而不是在
安装界面刷入。

RedMagic 11 Pro 的通话回声消除需要 FastRPC 音频服务和 399 版或 406 及更新版本的
boot 镜像（405 版不含回声消除）；肩键和 RGB 灯需要 406 版 boot 镜像；自 12 月 16 日
的更新起，指纹识别需要 578 版 boot 镜像。先运行
`sudo pacman -Syu`，再按上述步骤更新内核。

## 重新安装

启动时按住音量键进入安装界面，然后按上面的步骤重新安装。这会清除已安装的系统
及其数据；如果还想找回 Android 的数据，请先
[备份 Android](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#back-up-and-restore-android)。
