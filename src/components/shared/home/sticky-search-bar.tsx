"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { summarizeSearch, type HomeSearchParams } from "./home-search";
import { OfferingTabs } from "./offering-tabs";

export const HERO_SEARCH_ID = "hero-search";

export const StickySearchBar = ({ search }: { search: HomeSearchParams }) => {
  const [show, setShow] = useState(false);
  const { where, when, who } = summarizeSearch(search);

  // Show the bar once the hero search has scrolled up behind the navbar.
  useEffect(() => {
    const target = document.getElementById(HERO_SEARCH_ID);
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { rootMargin: "-80px 0px 0px 0px" } // 80px = navbar height (h-20)
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const openSearch = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

    window.setTimeout(
      () =>
        document
          .getElementById(HERO_SEARCH_ID)
          ?.querySelector<HTMLElement>("input, button")
          ?.focus({ preventScroll: true }),
      reduceMotion ? 0 : 350
    );
  };

  return (
    <div
      inert={!show}
      aria-hidden={!show}
      className={`fixed inset-x-0 top-20 z-30 border-b border-ink-200 bg-surface/95 backdrop-blur transition duration-200 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 md:justify-between lg:px-8">
        <OfferingTabs label="Quick browse" className="hidden md:flex" />

        <button
          type="button"
          onClick={openSearch}
          aria-label="Edit your search"
          className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-full border border-ink-200 bg-surface py-1.5 pl-5 pr-1.5 text-sm shadow-sm transition hover:shadow-md md:max-w-md md:flex-none"
        >
          <span className="flex min-w-0 items-center divide-x divide-ink-200">
            <span className="truncate pr-3 font-semibold text-ink-900">{where}</span>
            <span className="hidden truncate px-3 text-ink-700 sm:block">{when}</span>
            <span className="truncate pl-3 text-ink-500">{who}</span>
          </span>

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white">
            <Search className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
};