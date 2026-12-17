"use client";

import { useState, type FormEvent } from "react";
import { LayoutGrid, SlidersHorizontal } from "lucide-react";

import {
  LISTING_CATEGORIES,
  LISTING_SORT_IDS,
  LISTING_SORT_LABELS,
  LISTING_TOP_RATED_MIN,
  type ListingSort,
} from "@/config/listing.config";
import { useQueryParams } from "@/lib/hooks/use-query-params";
import { DEFAULT_CURRENCY } from "@/lib/utils/money";

type ListingFiltersProps = {
  category?: string;
  sort: ListingSort;
  minPrice?: number;
  maxPrice?: number;
  deals?: boolean;
  minRating?: number;
};

const CATEGORY_TABS = [{ id: "", label: "All", icon: LayoutGrid }, ...LISTING_CATEGORIES];

const CONTROL =
  "rounded-full border border-ink-300 bg-surface px-4 py-2 text-sm font-medium text-ink-800 transition hover:border-ink-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30";

const INPUT =
  "w-full rounded-xl border border-ink-300 bg-surface px-3 py-2 text-sm text-ink-800 outline-none ring-brand-300 focus:ring-2";

export function ListingFilters({
  category = "",
  sort,
  minPrice,
  maxPrice,
  deals = false,
  minRating,
}: ListingFiltersProps) {
  const { update, pending } = useQueryParams();
  const [panelOpen, setPanelOpen] = useState(false);

  const topRated = minRating != null && minRating >= LISTING_TOP_RATED_MIN;
  const activeFilters =
    (minPrice != null ? 1 : 0) + (maxPrice != null ? 1 : 0) + (deals ? 1 : 0) + (topRated ? 1 : 0);

  const applyFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    update({
      minPrice: String(form.get("minPrice") ?? "").trim() || null,
      maxPrice: String(form.get("maxPrice") ?? "").trim() || null,
      deals: form.get("deals") ? "1" : null,
      minRating: form.get("topRated") ? String(LISTING_TOP_RATED_MIN) : null,
    });
    setPanelOpen(false);
  };

  // The same two controls are shown beside the strip on desktop and under it on phones.
  const controls = (
    <>
      <select
        aria-label="Sort by"
        value={sort}
        onChange={(event) =>
          update({ sort: event.target.value === "newest" ? null : event.target.value })
        }
        className={`${CONTROL} max-md:flex-1`}
      >
        {LISTING_SORT_IDS.map((id) => (
          <option key={id} value={id}>
            {LISTING_SORT_LABELS[id]}
          </option>
        ))}
      </select>

      <button
        type="button"
        aria-expanded={panelOpen}
        onClick={() => setPanelOpen((open) => !open)}
        className={`${CONTROL} inline-flex items-center gap-2`}
      >
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        Filters{activeFilters > 0 ? ` · ${activeFilters}` : ""}
      </button>
    </>
  );

  return (
    <div aria-busy={pending} className={`transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div className="flex items-center justify-between gap-4 border-b border-ink-200">
        <div className="flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_TABS.map(({ id, label, icon: Icon }) => {
            const active = category === id;

            return (
              <button
                key={id || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => update({ category: id || null })}
                className={`flex shrink-0 flex-col items-center gap-1 border-b-2 pb-3 pt-2 text-xs font-medium transition ${
                  active
                    ? "border-ink-900 text-ink-900"
                    : "border-transparent text-ink-500 hover:text-ink-800"
                }`}
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center gap-2 pb-2 md:flex">{controls}</div>
      </div>

      <div className="mt-3 flex items-center gap-2 md:hidden">{controls}</div>

      {panelOpen && (
        <form
          key={`${minPrice ?? ""}-${maxPrice ?? ""}-${deals}-${minRating ?? ""}`}
          onSubmit={applyFilters}
          className="mt-4 max-w-md rounded-2xl border border-ink-200 bg-surface p-4 shadow-sm"
        >
          <p className="mb-3 text-sm font-semibold text-ink-900">
            Price per night ({DEFAULT_CURRENCY})
          </p>

          <div className="grid grid-cols-2 gap-3">
            <input
              name="minPrice"
              type="number"
              min={0}
              inputMode="numeric"
              placeholder="Min"
              aria-label="Minimum price"
              defaultValue={minPrice}
              className={INPUT}
            />
            <input
              name="maxPrice"
              type="number"
              min={0}
              inputMode="numeric"
              placeholder="Max"
              aria-label="Maximum price"
              defaultValue={maxPrice}
              className={INPUT}
            />
          </div>

          <div className="mt-4 space-y-2 border-t border-ink-200 pt-4 text-sm text-ink-800">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="deals"
                defaultChecked={deals}
                className="h-4 w-4 accent-brand-500"
              />
              Only deals
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="topRated"
                defaultChecked={topRated}
                className="h-4 w-4 accent-brand-500"
              />
              Rated {LISTING_TOP_RATED_MIN} and up
            </label>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                update({ minPrice: null, maxPrice: null, deals: null, minRating: null });
                setPanelOpen(false);
              }}
              className="text-sm font-medium text-ink-700 underline"
            >
              Clear
            </button>
            <button
              type="submit"
              className="rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Show results
            </button>
          </div>
        </form>
      )}
    </div>
  );
}