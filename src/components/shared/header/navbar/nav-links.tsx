"use client";

import { usePathname } from "next/navigation";

import { OfferingTabs } from "@/components/shared/home/offering-tabs";

// The hero shows the tabs on the home page, so the navbar only needs them elsewhere.
export const NavLinks = () => {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return <OfferingTabs label="Browse Wikendia" className="hidden md:flex" />;
};