---
title: Droidloom
weight: 90
prev: development
next: logo
---

[Droidloom](https://github.com/denialwm/droidloom) 在独立的 Linux Wayland 窗口中运行
Android 应用。它使用共享内核的 Android 用户空间、真实的 Android API、GPU 加速，以及
原生桌面应用目录。明日方舟：终末地通过 Droidloom 运行。

这是早期预览。预构建软件包支持 x86_64 上的 Arch Linux、Ubuntu 24.04、Debian 13、Fedora 44 和
NixOS 26.05（或更新版本），以及 aarch64 上的 Arch Linux ARM。AMD 和 Intel 显卡原生渲染。
在 x86_64 上，NVIDIA 显卡通过 [GPU 转发](https://denialwm.org/droidloom.html#nvidia)渲染；`droidloomctl gpu` 会显示 Android 使用哪块显卡，也可以改选另一块。
WhatsApp 和 Phone 已在 Hyprland 上测试。
首次启动之后，Droidloom 会在你登录 Wayland 会话时自动启动，`systemctl --user disable droidloom` 可以关闭。
启动应用不会拉起已经停止的运行时。

Droidloom 不使用闭源库。其原创代码采用
[GPL-3.0-or-later](https://github.com/denialwm/droidloom/blob/main/LICENSE)。
不使用专有翻译二进制。Google 应用是单独的可选软件包，遵守 Google 自己的条款。
你自行安装的 APK 仍遵守它自己的条款。

## 安装

在 Arch Linux、Arch Linux ARM、Ubuntu、Debian 或 Fedora 上，连同 Google 应用一起安装：

```console
curl -fLO https://denialwm.github.io/droidloom/install.sh
less install.sh
sh install.sh --gapps
droidloomctl start
```

去掉 `--gapps` 即只安装 Droidloom。更新（包括 Google 应用）随系统一起获取。
之后再添加 Google 应用，用你的包管理器安装 `droidloom-gapps`：如果 Android 从未启动过，它们会自动启用；否则需要全新的
Android 存储（[方法](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#google-apps)）。
在手机上，与系统一起刷入：[在手机上安装](../install-on-a-phone/#google-应用)。

在 NixOS 上，添加 flake `github:denialwm/droidloom/nixos` 并启用其模块
（[方法](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#nixos)）。

完整指南（包括首次设置和 APK）：
[docs/INSTALL.md](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md)。

Droidloom 的文本输入契约涵盖 Android 输入法，以及关闭 Denial 键盘。参见
[文本输入契约](https://github.com/denialwm/droidloom/blob/main/docs/contracts/text-input-v1.md)。
