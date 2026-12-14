import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ListingPaginationProps = {
  page: number;
  pageCount: number;
  hrefFor: (page: number) => string;
};

const ITEM = "flex h-9 min-w-9 items-center justify-center rounded-full px-3 text-sm font-medium transition";

export function ListingPagination({ page, pageCount, hrefFor }: ListingPaginationProps) {
  if (pageCount <= 1) return null;

  // A window of up to five page numbers around the current page.
  const start = Math.max(1, Math.min(page - 2, pageCount - 4));
  const end = Math.min(pageCount, start + 4);
  const numbers = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} aria-label="Previous page" className={`${ITEM} hover:bg-ink-100`}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}

      {numbers.map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className={`${ITEM} bg-ink-900 text-white`}>
            {number}
          </span>
        ) : (
          <Link key={number} href={hrefFor(number)} className={`${ITEM} text-ink-700 hover:bg-ink-100`}>
            {number}
          </Link>
        )
      )}

      {page < pageCount && (
        <Link href={hrefFor(page + 1)} aria-label="Next page" className={`${ITEM} hover:bg-ink-100`}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}