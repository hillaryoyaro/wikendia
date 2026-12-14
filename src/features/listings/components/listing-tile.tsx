import Link from "next/link";
import { Star } from "lucide-react";

import { SafeImage } from "@/components/shared/common/safe-image";
import { formatMoney } from "@/lib/utils/money";
import { plural } from "@/lib/utils/plural";
import type { ListingTileData } from "../types";

type ListingTileProps = { item: ListingTileData; nights?: number };

export const ListingTile = ({ item, nights }: ListingTileProps) => (
  <Link
    href={item.href}
    className="group block space-y-2 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
  >
    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-ink-100">
      <SafeImage
        src={item.image}
        alt={item.title}
        width={420}
        height={315}
        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
    </div>

    <div className="space-y-0.5 px-0.5">
      <p className="inline-flex rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-700">
        {item.location}
      </p>
      <p className="line-clamp-1 text-sm font-medium text-ink-900">{item.title}</p>
      <p className="flex items-center gap-1.5 text-xs text-ink-500">
        <span>
          {nights
            ? `${formatMoney(item.pricePerNight * nights)} for ${plural(nights, "night")}`
            : `${formatMoney(item.pricePerNight)} per night`}
        </span>

        {item.rating != null && (
          <span className="inline-flex items-center gap-0.5">
            <Star className="h-3 w-3 fill-current text-ink-700" aria-hidden="true" />
            {item.rating.toFixed(1)}
          </span>
        )}
      </p>
    </div>
  </Link>
);