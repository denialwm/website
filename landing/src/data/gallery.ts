export interface GalleryClip {
  id: "lockscreen" | "polkit" | "overview" | "customization" | "appSwitcher" | "devtools";
  src: string;
  poster: string;
  shortcut?: string;
}

export const DESKTOP_GALLERY: GalleryClip[] = [
  {
    id: "lockscreen",
    src: "/assets/gallery-lockscreen.mp4",
    poster: "/assets/gallery-lockscreen.webp",
    shortcut: "SUPER L",
  },
  {
    id: "polkit",
    src: "/assets/gallery-polkit.mp4",
    poster: "/assets/gallery-polkit.webp",
  },
  {
    id: "overview",
    src: "/assets/gallery-activity-overview.mp4",
    poster: "/assets/gallery-activity-overview.webp",
    shortcut: "SUPER A",
  },
  {
    id: "customization",
    src: "/assets/gallery-customization.mp4",
    poster: "/assets/gallery-customization.webp",
  },
  {
    id: "appSwitcher",
    src: "/assets/gallery-app-switcher.mp4",
    poster: "/assets/gallery-app-switcher.webp",
    shortcut: "SUPER Tab",
  },
  {
    id: "devtools",
    src: "/assets/gallery-2026-08-03.mp4",
    poster: "/assets/gallery-2026-08-03.webp",
  },
];

export interface MobileScreen {
  id: "home" | "recents" | "notifications" | "keyboard" | "lock" | "quickSettings";
  src: string;
  width: number;
  height: number;
}

export const MOBILE_SCREENS: MobileScreen[] = [
  { id: "home", src: "/assets/mobile-home.webp", width: 600, height: 1334 },
  { id: "recents", src: "/assets/mobile-recents.webp", width: 600, height: 1334 },
  { id: "notifications", src: "/assets/mobile-notifications.webp", width: 600, height: 1334 },
  { id: "keyboard", src: "/assets/mobile-keyboard.webp", width: 600, height: 1334 },
  { id: "lock", src: "/assets/mobile-lock.webp", width: 600, height: 1334 },
  { id: "quickSettings", src: "/assets/mobile-quick-settings.webp", width: 600, height: 1334 },
];
