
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

export type Offering = NavigationItem & {
  icon: LucideIcon;
};

export const offerings: Offering[] = [
  {
    label: "Stays",
    href: "/listings",
    icon: BedDouble,
  },
  {
    label: "Events",
    href: "/events",
    icon: CalendarDays,
  },
  {
    label: "Experiences",
    href: "/experiences",
    icon: Compass,
  },
  {
    label: "Services",
    href: "/services",
    icon: BriefcaseBusiness,
  },
];

export const defaultOffering = offerings[0];

export function getOfferingForPath(
  pathname: string,
): Offering | undefined {
  return offerings.find(
    ({ href }) =>
      pathname === href || pathname.startsWith(`${href}/`),
  );
}

export function getActiveOffering(
  pathname: string,
): Offering | undefined {
  return pathname === "/"
    ? defaultOffering
    : getOfferingForPath(pathname);
}

export type HeroTrustPoint = {
  label: string;
  icon: LucideIcon;
};

export const heroContent = {
  headline: "More than",
  headlineAccent: "a stay.",
  subline: "Stays, events, experiences and services, all in one place.",
  trust: [
    {
      label: "Pay with M-Pesa or card",
      icon: CreditCard,
    },
    {
      label: "Secure booking",
      icon: ShieldCheck,
    },
  ] satisfies HeroTrustPoint[],
} as const;
