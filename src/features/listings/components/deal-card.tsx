import Link from "next/link";
import type { ListingTileData } from "../types";

import { DiscountBadge } from "./discount-badge";
import { PriceBlock } from "./price-block";
import { RatingLine } from "./rating-line";
import { SafeImage } from "@/components/shared/common/safe-image";
import { getDiscountPercent } from "@/lib/utils/money";

export const DealCard = ({ item }: { item: ListingTileData }) => {
  const percent = getDiscountPercent(item.pricePerNight, item.listPrice);
  const hasReviews = item.rating != null && (item.reviewCount ?? 0) > 0;

  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-200 bg-surface transition hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        <SafeImage
          src={item.image}
          alt={item.title}
          width={420}
          height={315}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <DiscountBadge percent={percent} className="absolute left-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="truncate text-[11px] font-medium uppercase tracking-wide text-ink-500">
          {item.location}
        </p>

        <h3 className="line-clamp-2 text-sm font-medium text-ink-900">{item.title}</h3>

        {hasReviews ? (
          <RatingLine rating={item.rating!} count={item.reviewCount!} />
        ) : (
          <p className="text-xs font-medium text-brand-600">New</p>
        )}

        <div className="mt-auto pt-1">
          <PriceBlock price={item.pricePerNight} listPrice={item.listPrice} />
        </div>
      </div>
    </Link>
  );
};