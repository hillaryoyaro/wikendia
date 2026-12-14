import {
  BedDouble,
  BriefcaseBusiness,
  CalendarDays,
  Compass,
  CreditCard,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import type { NavigationItem } from "./navigation.config";

export type OfferingTheme = {
  bg: string; // active-tab background, and the base color of the hover tint
  fg: string; // text and icon on top of bg when the tab is active
  ink?: string; // hover text color on a light tint (set it for light colors like gold)
};

export type Offering = NavigationItem & {
  theme: OfferingTheme;
  icon: LucideIcon;
};

// The four things Wikendia sells. One list drives the hero tabs, the sticky bar,
// the navbar on inner pages, the phone menu, and each tab's colors.
export const offerings: Offering[] = [
  {
    label: "Stays",
    href: "/listings",
    icon: BedDouble,
    theme: { bg: "#124734", fg: "#FFFFFF" }, // dark forest
  },
  {
    label: "Events",
    href: "/events",
    icon: CalendarDays,
    theme: { bg: "#A32424", fg: "#FFFFFF" }, // red
  },
  {
    label: "Experiences",
    href: "/experiences",
    icon: Compass,
    theme: { bg: "#D4A017", fg: "#1A1A1A", ink: "#7A5A00" }, // golden, darker text on hover
  },
  {
    label: "Services",
    href: "/services",
    icon: BriefcaseBusiness,
    theme: { bg: "#111111", fg: "#FFFFFF" }, // black
  },
];

export const defaultOffering = offerings[0];

// Finds the offering for a URL, so /events and /events/42 both match Events.
export function getOfferingForPath(pathname: string): Offering | undefined {
  return offerings.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`));
}

// The tab to highlight: the home page is the stays search, so it counts as Stays.
// Other pages (account, login...) highlight nothing.
export function getActiveOffering(pathname: string): Offering | undefined {
  return pathname === "/" ? defaultOffering : getOfferingForPath(pathname);
}

export type HeroTrustPoint = { label: string; icon: LucideIcon };

export const heroContent = {
  headline: "More than",
  headlineAccent: "a stay.",
  subline: "Stays, events, experiences and services, all in one place.",

  // Only keep claims that are true today.
  trust: [
    { label: "Pay with M-Pesa or card", icon: CreditCard },
    { label: "Secure booking", icon: ShieldCheck },
  ] satisfies HeroTrustPoint[],
} as const;