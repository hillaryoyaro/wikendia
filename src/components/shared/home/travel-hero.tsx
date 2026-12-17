
"use client";

import { heroContent } from "@/config/hero.config";
import type { HomeSearchParams } from "./home-search";
import { OfferingTabs } from "./offering-tabs";
import { SearchBar } from "./search";
import { HERO_SEARCH_ID, StickySearchBar } from "./sticky-search-bar";

type TravelHeroProps = {
  search?: HomeSearchParams;
};

export function TravelHero({ search = {} }: TravelHeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-brand-50 to-surface">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 sm:pb-10 sm:pt-5 lg:px-8 lg:pb-12 lg:pt-6">

        {/* 1. Offering navigation */}
        <OfferingTabs className="mx-auto flex" />

        {/* 2. Primary search action */}
        <div
          id={HERO_SEARCH_ID}
          className="relative z-30 mx-auto mt-4 w-full max-w-5xl"
        >
          <SearchBar initial={search} />
        </div>

        {/* 3. Trust and reassurance */}
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-600">
          {heroContent.trust.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon
                className="h-4 w-4 text-brand-500"
                aria-hidden="true"
              />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* Sticky search appears after the main search scrolls out of view */}
      <StickySearchBar search={search} />
    </section>
  );
}
