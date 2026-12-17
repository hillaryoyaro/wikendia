
import { Suspense } from "react";

import {
  TravelHero,
  type HomeSearchParams,
} from "@/components/shared/home";

import { ListingCollectionRow } from "@/features/listings/components/listing-collection-row";
import { ListingRowSkeleton } from "@/features/listings/components/listing-row-skeleton";
import { LocationGroupsSection } from "@/features/listings/components/location-groups-section";

import {
  HOME_COLLECTIONS,
  HOME_LOCATION_GROUPS,
} from "@/features/listings/config/home-collections";

type HomePageProps = {
  searchParams: Promise<HomeSearchParams>;
};

export default async function HomePage({
  searchParams,
}: HomePageProps) {
  const search = await searchParams;

  return (
    <>
      <main>
        <TravelHero search={search} />

        {/* Homepage listing collections */}
        {HOME_COLLECTIONS.map((collection) => (
          <Suspense
            key={collection.id}
            fallback={<ListingRowSkeleton />}
          >
            <ListingCollectionRow collection={collection} />
          </Suspense>
        ))}

        {/* Properties grouped by location */}
        <Suspense fallback={<ListingRowSkeleton />}>
          <LocationGroupsSection {...HOME_LOCATION_GROUPS} />
        </Suspense>
      </main>

     
    </>
  );
}
