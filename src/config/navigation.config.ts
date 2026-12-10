import type { AuthUser } from "@/features/auth/types";

/* ========================= TYPES ========================= */

export type NavigationItem = {
  label: string;
  href: string;
  // Used inside the user menu when the short label is ambiguous.
  menuLabel?: string;
};

type MenuBase = { label: string; description?: string; strong?: boolean };

export type MenuActionId = "signOut" | "openAuth" | "openLocale";

export type MenuEntry =
  | (MenuBase & { type: "link"; href: string })
  | (MenuBase & { type: "action"; action: MenuActionId });

export type MenuSection = MenuEntry[];

/* ========================= NAVIGATION DATA ========================= */

// Centered header links (desktop) and top of the mobile sheet.
export const mainNavigation: NavigationItem[] = [
  { label: "Stays", href: "/listings" },
  { label: "Events", href: "/events" },
  { label: "Experiences", href: "/experiences" },
  { label: "Services", href: "/services" },
];

// Right-hand header link, also reused inside the user menu.
export const hostCta = {
  label: "List your property",
  hostLabel: "Switch to hosting",
  href: "/hosting/dashboard",
} as const;

// Bold top block of the logged-in menu.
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

/* ========================= MENU BUILDERS ========================= */

const link = (
  label: string,
  href: string,
  extra: Partial<MenuBase> = {}
): MenuEntry => ({ type: "link", label, href, ...extra });

const act = (
  label: string,
  action: MenuActionId,
  extra: Partial<MenuBase> = {}
): MenuEntry => ({ type: "action", label, action, ...extra });

const toEntry = (item: NavigationItem, strong = false): MenuEntry =>
  link(item.menuLabel ?? item.label, item.href, { strong });

/* ========================= SHARED ENTRIES ========================= */

const LANGUAGE_CURRENCY = act("Languages & currency", "openLocale");
const HELP_CENTER = link("Help Center", "/help");
const REFER_A_HOST = link("Refer a Host", "/hosting/refer");
const FIND_A_CO_HOST = link("Find a co-host", "/hosting/co-hosts");
const GIFT_CARDS = link("Gift cards", "/gift-cards");
const BECOME_A_HOST = link(hostCta.label, hostCta.href, {
  description: "It’s easy to start hosting and earn extra income.",
});

/* ========================= USER MENU ========================= */

// Sections shared by the desktop dropdown and the mobile sheet.
export function getUserMenuSections(user: AuthUser | null): MenuSection[] {
  if (!user) {
    return [
      [LANGUAGE_CURRENCY, HELP_CENTER],
      [BECOME_A_HOST],
      [REFER_A_HOST, FIND_A_CO_HOST, GIFT_CARDS],
      [act("Log in or sign up", "openAuth", { strong: true })],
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
    [LANGUAGE_CURRENCY, GIFT_CARDS, HELP_CENTER],
    [act("Log out", "signOut")],
  ];
}