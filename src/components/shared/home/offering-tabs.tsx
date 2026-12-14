"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getActiveOffering, offerings } from "@/config/hero.config";

type OfferingTabsProps = { label?: string; className?: string };

export const OfferingTabs = ({ label = "Browse Wikendia", className = "" }: OfferingTabsProps) => {
  const pathname = usePathname();
  const current = getActiveOffering(pathname);

  return (
    <nav
      aria-label={label}
      className={`w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-ink-200 bg-surface p-1 ${className || "flex"}`}
    >
      {offerings.map(({ label: name, href, icon: Icon, theme }) => {
        const active = current?.href === href;

        // Each tab carries its own colors as CSS variables:
        //  --tab-bg   the offering color (focus ring)
        //  --tab-tint the same color at 12%, used as the hover background
        //  --tab-ink  the hover text color (darker for light colors like gold)
        // The active tab gets the solid fill on top of that.
        const style = {
          "--tab-bg": theme.bg,
          "--tab-tint": `color-mix(in srgb, ${theme.bg} 12%, transparent)`,
          "--tab-ink": theme.ink ?? theme.bg,
          ...(active ? { backgroundColor: theme.bg, color: theme.fg } : {}),
        } as CSSProperties;

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "true" : undefined}
            style={style}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--tab-bg)] ${
              active
                ? ""
                : "text-ink-600 hover:bg-[color:var(--tab-tint)] hover:text-[color:var(--tab-ink)]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {name}
          </Link>
        );
      })}
    </nav>
  );
};