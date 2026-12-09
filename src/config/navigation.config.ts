import type { AuthUser } from "@/features/auth/types";

/* ========================= TYPES ========================= */

export type NavigationItem = {
  label: string;
  href: string;
  // Used inside the user menu when the short label is ambiguous.
  menuLabel?: string;
};

export type MenuEntry =
  | { type: "link"; label: string; href: string; strong?: boolean }
  | { type: "signOut"; label: string };

export type MenuSection = MenuEntry[];

/* ========================= NAVIGATION DATA ========================= */

// Centered header links (desktop) and top of the mobile sheet.
export const mainNavigation: NavigationItem[] = [
  { label: "Explore", href: "/listings" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Bold top block of the user menu.
export const authenticatedNavigation: NavigationItem[] = [
  { label: "Messages", href: "/account/messages" },
  { label: "Trips", href: "/account/trips" },
  { label: "Favorites", href: "/account/favorites" },
];

export const accountNavigation: NavigationItem[] = [
  { label: "Account", href: "/account/dashboard" },
  { label: "Profile", href: "/account/profile" },
];

export const hostingNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/hosting/dashboard", menuLabel: "Hosting dashboard" },
  { label: "Listings", href: "/hosting/listings", menuLabel: "My listings" },
  { label: "Reservations", href: "/hosting/reservations" },
  { label: "Calendar", href: "/hosting/calendar" },
];

/* ========================= USER MENU ========================= */

const toEntry = (item: NavigationItem, strong = false): MenuEntry => ({
  type: "link",
  label: item.menuLabel ?? item.label,
  href: item.href,
  strong,
});

const BECOME_A_HOST: MenuEntry = {
  type: "link",
  label: "Become a host",
  href: "/hosting/dashboard",
};

const SIGN_OUT: MenuEntry = { type: "signOut", label: "Log out" };

// Sections shared by the desktop dropdown and the mobile sheet.
export function getUserMenuSections(user: AuthUser | null): MenuSection[] {
  if (!user) {
    return [
      [
        { type: "link", label: "Sign up", href: "/register", strong: true },
        { type: "link", label: "Log in", href: "/login" },
      ],
      [{ ...BECOME_A_HOST, label: "Start hosting" }],
    ];
  }

  return [
    authenticatedNavigation.map((item) => toEntry(item, true)),
    [
      ...(user.isHost
        ? hostingNavigation.map((item) => toEntry(item))
        : [BECOME_A_HOST]),
      ...accountNavigation.map((item) => toEntry(item)),
    ],
    [SIGN_OUT],
  ];
}