
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  getActiveOffering,
  offerings,
} from "@/config/hero.config";

type OfferingTabsProps = {
  label?: string;
  className?: string;
};

export function OfferingTabs({
  label = "Browse Wikendia",
  className = "",
}: OfferingTabsProps) {
  const pathname = usePathname();

  const activeOffering = getActiveOffering(pathname);

  return (
    <nav
      aria-label={label}
      className={`wikendia-offering-tabs flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border p-1 ${className}`}
    >
      {offerings.map(({ label: name, href, icon: Icon }) => {
        const isActive = activeOffering?.href === href;

        // Converts /listings into listings, etc.
        const offeringKey = href.replace("/", "");

        return (
          <Link
            key={href}
            href={href}
            data-offering={offeringKey}
            aria-current={isActive ? "page" : undefined}
            className="wikendia-offering-tabs__link flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold"
          >
            <Icon
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />

            <span>{name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
