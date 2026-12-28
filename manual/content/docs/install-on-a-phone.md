---
title: Install on a phone
weight: 27
prev: mobile-and-tablets
next: configuration
---

Denial Mobile installs from one image that is the same for every phone and
tablet: Arch Linux ARM with Denial, the phone apps and
[Droidloom](../droidloom/). Each device adds only its own boot image, which
holds its kernel.

Installing replaces the Android on the slot you install to. Back up what you
want to keep first. An Android you keep on the other slot can lose its
encrypted data too: read [Encryption and Android](#encryption-and-android)
before you install.

## Devices

| Device | Boot image | Tested with stock firmware | Bootloader fastboot writes `boot` and `init_boot` | Maintainer |
| --- | --- | --- | :---: | --- |
| RedMagic 11 Pro | [nx809j-boot-626.zip](https://packages.denialwm.org/images/boot/nx809j/nx809j-boot-626.zip) | `Kaanapali.LA.1.0.r1-00850-STD.PROD-1.124266.75` | No | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Pad 4 | [iceland-boot-630.zip](https://packages.denialwm.org/images/boot/iceland/iceland-boot-630.zip) | `Kaanapali.LA.1.0.r1-00975-STD.PROD-1` | Yes | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus 12R | [aston-boot-623.zip](https://packages.denialwm.org/images/boot/aston/aston-boot-623.zip) | `Kailua.LA.1.0.r1-02022-STD.PROD-1` | Yes | [Doctor Logix](https://github.com/doctorlogix) |
| Motorola Edge 70 | [roadstr-boot-625.zip](https://packages.denialwm.org/images/boot/roadstr/roadstr-boot-625.zip) | `W1WR36.39-115` | Yes | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Nord CE 2 5G | [ivan-boot-597.zip](https://packages.denialwm.org/images/boot/ivan/ivan-boot-597.zip) | `IV2201_11_A.13` | Yes, `boot` only | [Doctor Logix](https://github.com/doctorlogix) |
| Xiaomi Redmi Note 11 Pro+ 5G | [pissarro-boot-598.zip](https://packages.denialwm.org/images/boot/pissarro/pissarro-boot-598.zip) | `V816.0.15.0.TKTEUXM` | Yes, `boot` only | [Doctor Logix](https://github.com/doctorlogix) |
| Xiaomi 11T Pro | [vili-boot-596.zip](https://packages.denialwm.org/images/boot/vili/vili-boot-596.zip) | `V14.0.18.0.TKDEUXM` | Yes, `boot` only | [Doctor Logix](https://github.com/doctorlogix) |
| Lenovo Idea Tab Pro | [tb373fu-boot-580-restart.zip](https://packages.denialwm.org/images/boot/tb373fu/tb373fu-boot-580-restart.zip) | `TB373FU_ROW_OPEN_USER_M21.814_A16_ZUI_17.5.10.057_ST_260311` | Yes | [Doctor Logix](https://github.com/doctorlogix) |
| OnePlus Pad 3 | [erhai-boot-165.zip](https://packages.denialwm.org/images/boot/erhai/erhai-boot-165.zip) | `Pakala.LA.1.0.r1-01218-STD.PROD-1` | Yes | [amenyxia](https://github.com/amenyxia) |
| Google Pixel 6 | [oriole-boot-ec255f09.zip](https://packages.denialwm.org/images/boot/oriole/oriole-boot-ec255f09.zip) | `CP1A.260405.005` | Yes, `boot` only | [noswad](https://github.com/TheNoswad) |
| Motorola Edge 40 Pro | [rtwo-boot-aa414231-b24b025.zip](https://packages.denialwm.org/images/boot/rtwo/rtwo-boot-aa414231-b24b025.zip) | `W1TRS36H.56-13-1-4` | Yes | [noneuclidianliquid](https://github.com/kriscrossapplesauce2004) |
| Motorola Moto G42 | [hawao-boot-1.zip](https://packages.denialwm.org/images/boot/hawao/hawao-boot-1.zip) | `T2SES33.73-23-2-15` | Yes, `boot` only | [absurd_thewired](https://github.com/polhdez) |

The maintainer brought the device to Linux Perpetua and looks after its boot image.

Other devices from the [device list](https://denialwm.org/mobile.html#devices)
join this table as their images are published.

## Downloads

| File | Holds |
| --- | --- |
| [denial-mobile-2026.12.20.zip](https://packages.denialwm.org/images/denial-mobile-2026.12.20.zip) (2.4 GB) | `userdata.img`, the system; `init_boot.img`, the installer every phone shares; `flash.sh`; `SHA256SUMS` |
| Your device's boot image, from the table above | `boot.img`, the kernel; `SHA256SUMS` |

Every download has a `.sha256` file beside it. Check the download, unpack it,
then check the files inside:

```console
sha256sum -c denial-mobile-2026.12.20.zip.sha256
unzip denial-mobile-2026.12.20.zip
cd denial-mobile-2026.12.20 && sha256sum -c SHA256SUMS
```

You also need `fastboot` on your computer, from Android's platform tools.

## Before you start

Two things are yours to do, and this guide does not cover them:

1. Unlock the phone's bootloader.
2. Write `boot.img` to `boot` and `init_boot.img` to `init_boot`, on the
   active slot.

The Google Pixel 6, OnePlus Nord CE 2 5G, Xiaomi Redmi Note 11 Pro+ 5G,
Xiaomi 11T Pro and Motorola Moto G42 have no `init_boot` partition. Their
`boot.img` already carries the installer, so write only `boot.img` and skip
`init_boot.img`.

Where a phone's own bootloader accepts both from fastboot, the table above
says so, and the commands are:

```console
fastboot flash boot boot.img
fastboot flash init_boot init_boot.img
fastboot reboot
```

On the Google Pixel 6, OnePlus Nord CE 2 5G, Xiaomi Redmi Note 11 Pro+ 5G,
Xiaomi 11T Pro and Motorola Moto G42, leave out the `init_boot` line.

Without a slot in the name, `fastboot` writes the active slot, the one the
phone starts from. Name the other one (`boot_a`, `boot_b`) only if that is
where you want Denial.

Where it does not, as on the RedMagic 11 Pro, they have to be written with
the vendor's own flashing method. That is needed once: later kernels go in
through Denial's installer (see [Updating](#updating)).

{{< callout type="warning" >}}
**Lenovo Idea Tab Pro (TB373FU):** some unlock guides replace the bootloader
partition `lk` with the one from the Chinese model, TB375FC. After unlocking,
put the TB373FU's own stock `lk` back before you write anything else. With the
Chinese one left in place the tablet reaches fastboot but starts no system: it
says "The current system is not compatible with the hardware" and powers off.
Use only an `lk` made for the TB373FU, best the one from the firmware your
tablet runs: with a wrong one it may not reach fastboot again.
{{< /callout >}}

The phone needs its stock firmware in place. The kernel loads the modem,
audio and sensor firmware from the phone's stock partitions; the table names
the stock release each boot image was tested with. With other firmware the
phone starts and says which release was tested; with required files missing
it stops at the install screen and says which release to flash.

## The install screen

`init_boot.img` is a small program that runs every time the phone starts,
before any system. It looks for an installed Denial system on `denial`, then
on `userdata`, and starts it. It stops at the install screen instead when:

- no system is installed yet, which is the case right after you wrote the
  two images;
- you hold a volume key while the phone starts, from the bootloader's logo
  until the screen appears.

The screen shows the phone's name, why it stopped, and the commands to
install. While it is up, the phone answers `fastboot` over USB, and takes
only these:

| Command | Does |
| --- | --- |
| `fastboot flash userdata userdata.img` | writes the system (`denial` in place of `userdata` where that partition exists) |
| `fastboot flash package FILE.pkg.tar.zst` | stores a package the system installs as it next starts |
| `fastboot flash ssh-key KEY.pub` | stores an SSH public key for your account |
| `fastboot flash boot boot.img` | writes the kernel, on the slot the phone started from |
| `fastboot flash init_boot init_boot.img` | writes the installer itself, on that slot |
| `fastboot oem restore boot` | puts back the kernel a [kernel update](#kernel-updates) replaced (`init_boot` for the startup) |
| `fastboot reboot` | leaves the install screen |

It writes nothing else: never the partition table, never the other slot.
`fastboot getvar denial-install` answers `yes` only here, which tells this
screen apart from the bootloader's own fastboot.

## Install

Start the phone. With the two images in place and no system installed yet,
it stops at the install screen and waits for fastboot over USB.

On Linux and macOS, from the unpacked folder:

```console
sh flash.sh
```

Or run the commands yourself, on any system:

```console
fastboot flash userdata userdata.img
fastboot reboot
```

{{< callout type="warning" >}}
Writing `userdata` erases Android's data. A phone that has a partition named
`denial` takes the system there instead (`fastboot flash denial
userdata.img`) and keeps `userdata`; `flash.sh` picks it by itself.
{{< /callout >}}

### Google apps

The image carries the Play Store and Play services: Droidloom turns them on
the first time Android starts, and `sudo pacman -Syu` keeps them up to date.
Nothing else to flash.

### An SSH key

SSH on the phone accepts keys only, and the image holds none. Before you
leave the install screen, give it your public key:

```console
fastboot flash ssh-key ~/.ssh/id_ed25519.pub
fastboot reboot
```

The key goes to the account you make in setup, and from then on
`ssh YOU@10.77.71.2` works over the USB cable, or the phone's address on
Wi-Fi. Without a key the only way in is the phone's own screen. You can add
one later the same way: hold a volume key while the phone starts, flash the
key, reboot.

## First start

The phone restarts into setup: language, Wi-Fi, time zone, your name and
password, a lock PIN, the phone's name, a recovery key if you want one, and a
fingerprint where the phone has a reader. Android starts with your session
when setup ends.

Your account can use `sudo` with its password.

Your home and Android's data are encrypted from the first start, as on any
phone, with the lock PIN: after a restart the phone shows only the time and a
PIN pad until you type it. The phone's own data goes under the same key: Wi-Fi
networks, Bluetooth pairings, fingerprints, messages, the call log and the
system log. So after a restart the phone joins Wi-Fi only once you type the
PIN; messages that come before it wait, sealed, and show then. Without a PIN
they unlock at boot by themselves until you set one. On a phone whose TrustZone Denial does not support,
setup warns that the PIN alone keeps the key and asks before it encrypts.
Where encrypting does not work, setup says so and asks whether to try again
or go on without encryption; Settings then
shows it in red, and [Encrypt an existing install](#encrypt-an-existing-install)
says how to encrypt later. The [encryption page](https://denialwm.org/mobile/encryption/)
lists exactly what is protected and how strongly.

## Encryption and Android

{{< callout type="warning" >}}
Using Denial on a phone can break Android's encryption on it. Where Denial
supports the phone's TrustZone, the secure part of the chip, it keeps the
lock PIN and the key of your folders there, where Android keeps its own. An
Android on the phone's other slot may then no longer unlock its data: back it
up before you install Denial.
{{< /callout >}}

It can go the other way too: Android or a firmware update can clear what
Denial keeps in TrustZone, and then the PIN no longer opens your folders. A
recovery key opens them without TrustZone. Setup offers one, and makes none
if you skip it; anyone who has it can open your data, so going without is a
fair choice. To make one later:

```console
sudo phonewave-encryption recovery-key
```

It prints 48 digits: write them down and keep them off the phone. When the
PIN no longer works, `sudo phonewave-encryption recover` takes them, over SSH.

## Encrypt an existing install {#encrypt-an-existing-install}

A phone installed before encryption was on, or set up without it, keeps
your home and Android's data plain, and Settings says so in red under Lock
screen and security. Encrypting them moves them, over SSH:

1. Check the space. The move copies each folder before it deletes the
   original, so the phone needs as much free space as the two folders hold:

   ```console
   sudo du -sh /home/YOU /var/lib/droidloom/users/$(id -u)
   df -h /
   ```

2. On an install from before 2026-12-19, add `inlinecrypt` to the options of
   `/` in `/etc/fstab` and restart, so the phone's own crypto engine does the
   work. Then give the filesystem what encryption needs:

   ```console
   sudo tune2fs -O encrypt,stable_inodes $(findmnt -no SOURCE /)
   ```

3. Set up the key, unless `sudo phonewave-encryption status` already says
   it is set up. On a phone whose TrustZone Denial does not support it first
   asks whether the PIN alone may keep the key; then it asks for your lock
   PIN twice (nothing for none), and whether you want a recovery key:

   ```console
   sudo phonewave-encryption setup
   ```

4. Move the folders under the key. Run it from `/`, with no other session
   open in your home: it stops Denial and Android while it copies, checks
   every file, and keeps each original beside it as `.plain`.

   ```console
   cd /
   sudo phonewave-encryption migrate /home/YOU /var/lib/droidloom/users/$(id -u)
   ```

5. Once the phone starts as before and your files are there, delete the
   plain copies:

   ```console
   sudo phonewave-encryption finish /home/YOU /var/lib/droidloom/users/$(id -u)
   ```

   Until then, `sudo phonewave-encryption rollback FOLDER` puts an original
   back.

6. Move the phone's own data under the key too: Wi-Fi networks, Bluetooth
   pairings, fingerprints, messages and the system log. The first unlock
   after a restart does it by itself; to do it now:

   ```console
   sudo phonewave-encryption protect
   ```

## Updating

The system updates like any Arch Linux:

```console
sudo pacman -Syu
```

That covers Denial, the apps, Droidloom and the device services. The kernel
and the startup (`init_boot`, the installer every phone shares) never update
that way: writing them is the one change a phone may not survive, so you
decide if and when.

### Kernel updates {#kernel-updates}

Open **Packages**, then **Updates**. The row with your phone's name opens its
page: the Linux version it runs and the day it was built, the kernel and the
startup it holds, the update when there is one, the version kept to go back
to, and the older releases. Packages also tells you when an update is ready.
Pick **Update**, read what it risks, enter your password, and restart when it
is written.

Packages checks every update against Denial's signed list before it writes
anything, and keeps a copy of what the phone runs now. An update stays once
Denial has run on it for a minute. If it does not start Denial three times in
a row, the phone puts the kept version back by itself, and Packages says so.
**Go back** puts the kept version back whenever you like.

A kernel that does not start at all cannot be caught that way. Hold a volume
key while the phone starts to reach the install screen, then press
**Volume Up** twice to put back the kept kernel, or **Volume Down** twice for
the kept startup; over USB, `fastboot oem restore boot` or `fastboot oem
restore init_boot` does the same. If the install screen does not come up
either, write a known good boot image from the bootloader's own fastboot. The
RedMagic 11 Pro's bootloader cannot write boot images, so a startup that never
runs needs EDL there; Packages warns before such an update.

### By hand

The boot images in the table above can also be written by hand: download the
newer one for your device, then bring the phone to the install screen by
holding a volume key while it starts, from the bootloader's logo until the
screen appears. From there:

```console
fastboot flash boot boot.img
fastboot reboot
```

The install screen's fastboot writes `boot`, and `init_boot` where the phone
has one, on every phone, also where the bootloader's own does not. It always writes the slot the phone
started from, and refuses the other one.

On the Xiaomi Redmi Note 11 Pro+ 5G, `boot` is write-protected once Linux starts,
so Packages shows the command instead of writing it: write kernel updates from
the bootloader's own fastboot (**Power + Volume Down** from power-off, or
`sudo reboot bootloader`) with `fastboot flash boot boot.img` instead of the
install screen.

On the RedMagic 11 Pro, call echo cancellation needs the FastRPC audio
service and boot image 399, or 406 and newer (405 leaves it out); the shoulder
triggers and the RGB lights need boot image 406; since the updates of
December 16, the fingerprint reader needs boot image 578. Run `sudo pacman -Syu` first,
then update the kernel as described above.

## Starting over

Hold a volume key while the phone starts to reach the install screen, then
install again as above. That erases the installed system and its data;
[back up Android](https://github.com/denialwm/droidloom/blob/main/docs/INSTALL.md#back-up-and-restore-android)
first if you want it back.
