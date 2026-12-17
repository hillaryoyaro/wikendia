import Link from "next/link";

import { DiscountBadge } from "./discount-badge";
import { PriceBlock } from "./price-block";
import { RatingLine } from "./rating-line";
import { SafeImage } from "@/components/shared/common/safe-image";
import { getDiscountPercent } from "@/lib/utils/money";
import { plural } from "@/lib/utils/plural";
import type { ListingTileData } from "../types";


export type ListingCardVariant = "tile" | "deal";

type ListingCardProps = {
  item: ListingTileData;
  variant?: ListingCardVariant;
  nights?: number; // when set, prices show the stay total instead of per night
};

// The two looks differ only in the frame: borderless (Airbnb) or bordered (Amazon).
const FRAME: Record<ListingCardVariant, { link: string; image: string; body: string }> = {
  tile: { link: "", image: "rounded-2xl", body: "pt-2" },
  deal: {
    link: "overflow-hidden border border-ink-200 bg-surface transition hover:shadow-lg",
    image: "",
    body: "p-3",
  },
};

export const ListingCard = ({ item, variant = "tile", nights }: ListingCardProps) => {
  const frame = FRAME[variant];
  const multiplier = nights ?? 1;
  const percent = getDiscountPercent(item.pricePerNight, item.listPrice);
  const hasReviews = item.rating != null && (item.reviewCount ?? 0) > 0;

  return (
    <Link
      href={item.href}
      className={`group flex h-full flex-col rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30 ${frame.link}`}
    >
      <div className={`relative aspect-[4/3] overflow-hidden bg-ink-100 ${frame.image}`}>
        <SafeImage
          src={item.image}
          alt={item.title}
          width={420}
          height={315}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <DiscountBadge percent={percent} className="absolute left-3 top-3" />
      </div>

      <div className={`flex flex-1 flex-col gap-1.5 ${frame.body}`}>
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
          <PriceBlock
            price={item.pricePerNight * multiplier}
            listPrice={item.listPrice != null ? item.listPrice * multiplier : null}
            unit={nights ? `for ${plural(nights, "night")}` : "per night"}
          />
        </div>
      </div>
    </Link>
  );
};