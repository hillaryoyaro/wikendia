import { Suspense } from "react";
import type { Metadata } from "next";

import { SearchBar } from "@/components/shared/home/search";
import { ListingFilters } from "@/features/listings/components/listing-filters";
import { ListingResults } from "@/features/listings/components/listing-results";
import { ListingGridSkeleton } from "@/features/listings/components/listing-row-skeleton";
import { parseListingFilters } from "@/features/listings/schemas/listing.schema";
import { flattenParams, type SearchParamsInput } from "@/lib/utils/url";

export const metadata: Metadata = {
  title: "Stays",
  description: "Find stays with the dates, guests and price you need.",
};

type ListingsPageProps = { searchParams: Promise<SearchParamsInput> };

export default async function ListingsPage({ searchParams }: ListingsPageProps) {
  const query = flattenParams(await searchParams);
  const filters = parseListingFilters(query);

  return (
    <>
      {/* z-30 keeps the search panels above the results below */}
      <section className="relative z-30 border-b border-ink-200 bg-gradient-to-b from-brand-50 to-surface px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SearchBar initial={query} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <ListingFilters
          category={filters.category}
          sort={filters.sort}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          deals={filters.deals}
          minRating={filters.minRating}
        />

        <div className="mt-6">
          {/* The key remounts the boundary on every change, so the skeleton shows while loading */}
          <Suspense key={JSON.stringify(query)} fallback={<ListingGridSkeleton />}>
            <ListingResults filters={filters} query={query} />
          </Suspense>
        </div>
      </div>
    </>
  );
}