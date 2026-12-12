import { CreditCard, ShieldCheck, type LucideIcon } from "lucide-react";

import type { NavigationItem } from "./navigation.config";

export type OfferingTheme = {
  bg: string; // header and active-tab background
  fg: string; // text and icons on top of bg
};

export type Offering = NavigationItem & { theme: OfferingTheme };

// The four things Wikendia sells. One list drives the hero tabs, the sticky bar,
// the navbar on inner pages, the phone menu, and each section's color.
export const offerings: Offering[] = [
  { label: "Stays", href: "/listings", theme: { bg: "#124734", fg: "#FFFFFF" } }, // dark forest
  { label: "Events", href: "/events", theme: { bg: "#A32424", fg: "#FFFFFF" } }, // red
  { label: "Experiences", href: "/experiences", theme: { bg: "#D4A017", fg: "#1A1A1A" } }, // golden
  { label: "Services", href: "/services", theme: { bg: "#111111", fg: "#FFFFFF" } }, // black
];

export const defaultOffering = offerings[0];

// Finds the offering for a URL, so /events and /events/42 both match Events.
export function getOfferingForPath(pathname: string): Offering | undefined {
  return offerings.find(({ href }) => pathname === href || pathname.startsWith(`${href}/`));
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