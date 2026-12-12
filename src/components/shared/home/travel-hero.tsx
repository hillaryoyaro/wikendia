"use client";
import { SearchBar } from "./search";
import { heroContent } from "@/config/hero.config";
import type { HomeSearchParams } from "./home-search";
import { OfferingTabs } from "./offering-tabs";
import { HERO_SEARCH_ID, StickySearchBar } from "./sticky-search-bar";


type TravelHeroProps = { search?: HomeSearchParams };

export function TravelHero({ search = {} }: TravelHeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-brand-50 to-surface">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        {/* 1. Promise */}
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {heroContent.headline}{" "}
            <span className="text-brand-500">{heroContent.headlineAccent}</span>
          </h1>

          <p className="mt-4 text-base text-ink-600 sm:text-lg">{heroContent.subline}</p>
        </div>

        {/* 2. Proof: the four offerings */}
        <OfferingTabs className="mx-auto mt-8 flex sm:mt-10" />

        {/* 3. Action: z-30 keeps the search dropdown panels above the sections below */}
        <div id={HERO_SEARCH_ID} className="relative z-30 mx-auto mt-4 w-full max-w-5xl">
          <SearchBar
            initialLocation={search.location}
            initialGuests={search.guests}
            initialAdults={search.adults}
            initialChildren={search.children}
            initialInfants={search.infants}
            initialCheckIn={search.checkIn}
            initialCheckOut={search.checkOut}
          />
        </div>

        {/* 4. Reassurance */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-600">
          {heroContent.trust.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-brand-500" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>

      {/* Appears under the navbar once the search above scrolls out of view */}
      <StickySearchBar search={search} />
    </section>
  );
}