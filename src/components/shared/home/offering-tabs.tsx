"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { offerings } from "@/config/hero.config";

type OfferingTabsProps = { label?: string; className?: string };

export const OfferingTabs = ({ label = "Browse Wikendia", className = "" }: OfferingTabsProps) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label={label}
      className={`w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-ink-200 bg-surface p-1 ${className || "flex"}`}
    >
      {offerings.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              active
                ? "bg-brand-900 text-white"
                : "text-ink-600 hover:bg-ink-100 hover:text-ink-900"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};