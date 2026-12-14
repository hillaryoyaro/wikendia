import { Suspense } from "react";

import { TravelHero, type HomeSearchParams } from "@/components/shared/home";
import { ListingRowSkeleton } from "@/features/listings/components/listing-row-skeleton";
import { TopPicksRow } from "@/features/listings/components/top-picks-row";

type HomePageProps = { searchParams: Promise<HomeSearchParams> };

export default async function HomePage({ searchParams }: HomePageProps) {
  const search = await searchParams;

  return (
    <>
      <TravelHero search={search} />

      <Suspense fallback={<ListingRowSkeleton />}>
        <TopPicksRow />
      </Suspense>
    </>
  );
}