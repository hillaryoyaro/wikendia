import Link from "next/link";

import { SafeImage } from "@/components/shared/common/safe-image";
import { getCategoryLabel } from "@/config/listing.config";
import { formatMoney, getDiscountPercent } from "@/lib/utils/money";
import { plural } from "@/lib/utils/plural";
import type { HostListingItem } from "../types";
import { DeleteListingButton } from "./delete-listing-button";
import { DiscountBadge } from "./discount-badge";
import { RatingLine } from "./rating-line";

export function HostListingCard({ item }: { item: HostListingItem }) {
  const percent = getDiscountPercent(item.pricePerNight, item.listPrice);
  const hasReviews = item.rating != null && (item.reviewCount ?? 0) > 0;

  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-ink-200 p-3 sm:flex-row sm:items-center">
      <Link
        href={item.href}
        className="block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-ink-100 sm:w-44"
      >
        <SafeImage
          src={item.image}
          alt={item.title}
          width={352}
          height={264}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-semibold text-ink-900">{item.title}</h3>
          {!item.isPublished && (
            <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
              Draft
            </span>
          )}
        </div>

        <p className="truncate text-sm text-ink-600">{item.location}</p>

        <p className="flex flex-wrap items-center gap-x-2 text-sm text-ink-600">
          <span className="font-medium text-ink-900">{formatMoney(item.pricePerNight)}</span>
          <span>per night</span>
          {percent > 0 && item.listPrice != null && (
            <>
              <del className="text-ink-500">{formatMoney(item.listPrice)}</del>
              <DiscountBadge percent={percent} />
            </>
          )}
        </p>

        {hasReviews ? (
          <RatingLine rating={item.rating!} count={item.reviewCount!} />
        ) : (
          <p className="text-xs text-ink-500">No reviews yet</p>
        )}

        <p className="text-xs text-ink-500">
          {getCategoryLabel(item.category)} · {plural(item.reservationCount, "booking")}
        </p>
      </div>

      <div className="flex items-start gap-2">
        <Link
          href={`/hosting/listings/${item.id}/edit`}
          className="rounded-full border border-ink-300 px-4 py-1.5 text-sm font-medium text-ink-800 transition hover:border-ink-900"
        >
          Edit
        </Link>
        <DeleteListingButton listingId={item.id} title={item.title} />
      </div>
    </li>
  );
}