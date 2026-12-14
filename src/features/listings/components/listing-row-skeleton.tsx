import { ROW_ITEM_CLASS } from "./listing-row";

const TileSkeleton = () => (
  <div>
    <div className="aspect-[4/3] animate-pulse rounded-2xl bg-ink-100" />
    <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-ink-100" />
    <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-ink-100" />
  </div>
);

export const ListingRowSkeleton = () => (
  <section aria-hidden="true" className="px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="h-7 w-56 animate-pulse rounded-lg bg-ink-100" />

      <div className="mt-4 flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className={ROW_ITEM_CLASS}>
            <TileSkeleton />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const ListingGridSkeleton = () => (
  <div
    aria-hidden="true"
    className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    {Array.from({ length: 8 }, (_, index) => (
      <TileSkeleton key={index} />
    ))}
  </div>
);