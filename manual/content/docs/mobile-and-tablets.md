---
title: Mobile and tablets
weight: 25
prev: using-denial
next: install-on-a-phone
---

This page covers the mobile shell: direct touch, the on-screen keyboard, the
settings a phone adds, and the system services that shell can use. To put Denial
on a phone, see [Install on a phone](../install-on-a-phone/).

## Touch on a window

On an ordinary window, direct touch reserves a compositor gesture vocabulary:

- Dragging one finger from any of its corners moves the window.
- Pinching two fingers resizes it.
- A two-finger downward swipe begun in its bottom 48 logical pixels minimizes
  it.
- Pinching four fingers on it inward, toward its center, closes it. Sliding
  four fingers across it together does not.

Three- and four-finger swipes use the same shortcut bindings as the touchpad:
by default, three fingers up open the Overview, three fingers left or right
switch windows, and four fingers switch workspaces.

Once a gesture is recognized, Denial cancels the application's previous touch
sequence. Those gestures are recognized at the native surface boundary, so
they continue to work when an application does not understand Denial shell
gestures. Touch, keyboard, and text-input state, including the built-in
keyboard, are part of the compositor protocol.

## Mobile shell

The explicitly selected mobile shell adds:

- a paged home grid
- app recents
- notification history
- quick settings
- a status bar
- mobile wallpaper controls
- an on-screen keyboard
- rotation controls
- edge gestures

Settings opens from the mobile home screen as a normal Denial-managed Wayland
window. On the mobile shell, the Screenshot quick setting captures the full
desktop without opening the region selector.

Cellular status, mobile data, SIM PIN handling, fingerprint presentation,
wake gestures, and haptic feedback appear only when the corresponding hardware
and system services are available.

## On-screen keyboard

Besides tapping, you can slide a finger across the letters of a word to write it
in one stroke, and hold a letter for its accents. The options are in
**Settings → Language and keyboard**:

- **Keyboard layouts** are the letter layouts you type with, up to four. A
  physical keyboard uses the same ones.
- **Suggestion languages** are the languages the keyboard suggests and corrects
  words in, up to eight. Turn on each one you write in. Denial comes with
  English, German, Spanish, French, Italian, Dutch, and Portuguese; with none
  on, there are no suggestions or corrections.
- **Autocorrect** replaces a mistyped word when you type a space or punctuation
  after it. Backspace right after that brings back what you typed.
- **Auto-capitalization** starts sentences and names with a capital. Turn it
  off to have capitals only where you press Shift.
- **Show the key you press** shows each letter in a bubble above your finger,
  which would otherwise hide it.
- **Resize apps above the keyboard** is off at first: the keyboard slides over
  the app, and a small handle at the right edge of the screen moves the app up
  to what is hidden. Turn it on if your apps keep hiding the field you type in,
  as chats and terminals can: the app then shrinks to the space above the
  keyboard, and gets its full height back when the keyboard closes. Apps that
  make room for the keyboard themselves, as Denial's own do, are the same
  either way.
- **Split keyboard** parts the keys in two halves on a wide screen, such as a
  tablet's, so each thumb reaches its own. Turn it off for one keyboard across
  the whole screen.
- **Keyboard height** goes from 80% to 130%. Taller keys are easier to hit;
  shorter ones leave more of the app in view.

With more than one suggestion language or layout, a language key shows beside
the numbers key, and the space bar names the one in use. With several
suggestion languages, a tap narrows the suggestions to one language after
another and then back to all of them, and holding the key switches the layout.
Otherwise a tap switches the layout. While fcitx5 runs two or more input
methods, a tap switches those instead.

The keys vibrate as you type. **Settings → Sound and vibration** turns that off
with **Keyboard vibration**, and can add a faint pulse for each key a swipe
crosses with **Swipe typing vibration**.

## Settings for a phone

Most of Settings is the same on a phone and a desktop
([all pages](../configuration/#settings-pages)). These are the ones a phone
adds, or that matter most there:

- **Display → App size** makes everything inside apps larger or smaller. It
  applies to apps you open after the change.
- **Display → Home screen** sets how many icons fit in a row, upright and in
  landscape, and the size of the icons and their names.
- **Display → Hide gesture pills** removes the small bars at the bottom of the
  screen. The swipes still work where they were.
- **Display → Always-on display** keeps the clock on the dark screen while the
  phone is locked, alone or with the lock screen's picture. It shows only on a
  phone whose panel can do it. With it off, a phone with a fingerprint sensor
  under the screen can still show where to touch.
- **Lock screen and security → Left shortcut** and **Right shortcut** choose
  the lock screen's two buttons: the flashlight, the camera, an app, or
  nothing. An app asks for the PIN first.
- **Notifications → Wake the screen** turns the screen on when a notification
  arrives. It is off at first.
- **Wallpaper and style → Motion → Phone shade** chooses how notifications and
  quick settings come down: as a sheet of glass, or fading in.
- **Monitor → Phone screen**, turned off, keeps the phone's own screen dark
  while a monitor shows the desktop. The page is there only while a monitor is
  plugged in.

## System services the shell can use

Denial uses the host's existing services. Optional integrations disappear or
become read-only when the service or hardware is missing.

With NetworkManager and ModemManager, or with [Phonewave](https://github.com/denialwm/phonewave)'s dmail modem service,
the mobile shell shows cellular registration, measured signal quality, and
whether a data bearer is connected. When dmail runs, Denial reads it first. The
Mobile data tile changes NetworkManager's global WWAN state, or dmail's data
state. It does not create an APN or carrier profile. A primary SIM PIN prompt accepts 4–8 digits
and reports remaining attempts. Unlocking the SIM never authenticates the
Denial session, and device authentication does not dismiss a blocking SIM
prompt. PUK recovery remains outside this interface. When dmail runs two SIMs,
**Settings → Mobile network** chooses which one is for mobile data, calls, and
new conversations.

Fingerprint unlock needs a lock PIN, set in **Settings → Lock screen and
security**. If fprintd reports a reader and an enrolled finger and a PIN is set,
verification starts automatically whenever the native session gate is locked,
including a `--start-locked` session. Password unlock remains available. That
page shows Fingerprint only when a reader is present, and it asks for the lock
PIN before listing or enrolling fingers.

Phonewave's `steinerd`, or `iio-sensor-proxy` where `steinerd` is absent,
provides automatic rotation for built-in panels.
Phonewave's `hapticd` can provide optional bounded tap and fingerprint-rejection
feedback.

## Custom shells

The reference desktop, including its mobile scene, is a plugin. An
alternative shell is a plugin that implements `ShellApplication` from
`package:denial_flutter_sdk/application.dart` and owns its whole UI tree.
Native Wayland ownership, resource lifetimes, authentication enforcement, and
recovery stay in Rust.

## Where this is documented

- [Using Denial]({{< relref "/docs/using-denial" >}}#touch-and-mobile-shell)
- [System services]({{< relref "/docs/system-services" >}})
- [Settings and displays]({{< relref "/docs/configuration" >}})
- [Screenshots and screen sharing]({{< relref "/docs/screen-capture" >}})
- [Architecture]({{< relref "/docs/architecture" >}}#input-and-surface-ownership)
- [Development]({{< relref "/docs/development" >}}#build-a-custom-shell)
