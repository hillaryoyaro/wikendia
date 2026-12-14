import Link from "next/link";

import { countNights } from "@/lib/utils/day";
import { plural } from "@/lib/utils/plural";
import { appendQuery } from "@/lib/utils/url";
import { searchListings } from "../services/listing.service";
import type { ListingFilters } from "../types";
import { ListingPagination } from "./listing-pagination";
import { ListingTile } from "./listing-tile";

// Search details that follow the person to the listing page, so its booking card is prefilled.
const CARRIED_KEYS = ["checkIn", "checkOut", "guests"] as const;

type ListingResultsProps = { filters: ListingFilters; query: Record<string, string> };

const Notice = ({ title, body, clear }: { title: string; body: string; clear?: boolean }) => (
  <div className="rounded-2xl border border-ink-200 px-6 py-16 text-center">
    <p className="text-lg font-semibold text-ink-900">{title}</p>
    <p className="mt-1 text-sm text-ink-600">{body}</p>
    {clear && (
      <Link
        href="/listings"
        className="mt-5 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
      >
        Clear all filters
      </Link>
    )}
  </div>
);

export async function ListingResults({ filters, query }: ListingResultsProps) {
  let result;
  try {
    result = await searchListings(filters);
  } catch (error) {
    console.error("[listings] search failed:", error);
    return <Notice title="We couldn't load places right now." body="Please refresh in a moment." />;
  }

  if (result.items.length === 0) {
    return (
      <Notice
        title="No places match your search"
        body="Try different dates, or remove some filters."
        clear
      />
    );
  }

  const nights =
    filters.checkIn && filters.checkOut ? countNights(filters.checkIn, filters.checkOut) : undefined;

  const carried = Object.fromEntries(CARRIED_KEYS.map((key) => [key, query[key]]));
  const hrefFor = (page: number) =>
    appendQuery("/listings", { ...query, page: page > 1 ? String(page) : undefined });

  return (
    <>
      <p className="mb-4 text-sm text-ink-600">{plural(result.total, "place")}</p>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {result.items.map((item) => (
          <li key={item.id}>
            <ListingTile item={{ ...item, href: appendQuery(item.href, carried) }} nights={nights} />
          </li>
        ))}
      </ul>

      <ListingPagination page={result.page} pageCount={result.pageCount} hrefFor={hrefFor} />
    </>
  );
}