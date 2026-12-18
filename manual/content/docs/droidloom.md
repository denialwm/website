---
title: Droidloom
weight: 90
prev: development
next: logo
---

[Droidloom](https://github.com/denialwm/droidloom) runs Android apps in separate
Linux Wayland windows. It uses a shared-kernel Android userspace with real
Android APIs, GPU acceleration, and a native desktop application catalog.
Arknights: Endfield runs through Droidloom.

This is an early preview. Prebuilt packages are published for Arch Linux,
Ubuntu 24.04, Debian 13, Fedora 44 and NixOS 26.05 (or newer) on x86_64, and for
Arch Linux ARM on aarch64.
AMD and Intel GPUs render natively. On x86_64, NVIDIA GPUs render through
[GPU forwarding](https://denialwm.org/droidloom.html#nvidia); `droidloomctl gpu`
shows which GPU Android uses and lets you choose another. WhatsApp and Phone have been tested on Hyprland.
After its first start, Droidloom starts when you log in to a Wayland session.
`systemctl --user disable droidloom` turns that off. Launching an app does not
start a stopped runtime.

Droidloom does not use closed-source libraries. Its original code is
[GPL-3.0-or-later](https://github.com/denialwm/droidloom/blob/main/LICENSE).
No proprietary translation binaries are used. Google apps are a separate,
optional package under Google's own terms. An APK you install keeps its own
terms.

## Install

On Arch Linux, Arch Linux ARM, Ubuntu, Debian or Fedora, with Google apps:

```console
curl -fLO https://denialwm.github.io/droidloom/install.sh
less install.sh
sh install.sh --gapps
droidloomctl start
```

Leave out `--gapps` for Droidloom without Google apps. Updates, Google apps
included, come with the rest of your system. To add Google apps later, install
`droidloom-gapps` with your package manager: they turn on by themselves if Android has
never started; otherwise they need fresh Android storage
([how](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#google-apps)).
On a phone, flash them with the system: [Install on a phone](../install-on-a-phone/#google-apps).

On NixOS, add the flake `github:denialwm/droidloom/nixos` and enable its module
([how](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#nixos)).

The full guide, with first-time setup and APKs:
[docs/INSTALL.md](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md).

Droidloom's text-input contract covers Android IME and Denial keyboard
dismissal. See the
[text input contract](https://github.com/denialwm/droidloom/blob/main/docs/contracts/text-input-v1.md).
