import { Suspense } from "react";

import { Navbar } from "@/components/shared/header/navbar/navbar";
import { TravelHero, type HomeSearchParams } from "@/components/shared/home";
import { ListingRowSkeleton } from "@/features/listings/components/listing-row-skeleton";import { TopPicksRow } from "@/features/listings/components/top-picks-row";

type HomePageProps = { searchParams: Promise<HomeSearchParams> };

export default async function HomePage({ searchParams }: HomePageProps) {
  const search = await searchParams;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <main>
        <TravelHero search={search} />

        {/* The hero paints immediately. The row streams in behind its skeleton. */}
        <Suspense fallback={<ListingRowSkeleton />}>
          <TopPicksRow />
        </Suspense>
      </main>
    </div>
  );
}