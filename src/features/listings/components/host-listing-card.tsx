import Link from "next/link";

import { SafeImage } from "@/components/shared/common/safe-image";
import { getCategoryLabel } from "@/config/listing.config";
import { formatMoney } from "@/lib/utils/money";
import { plural } from "@/lib/utils/plural";
import type { HostListingItem } from "../types";
import { DeleteListingButton } from "./delete-listing-button";

export function HostListingCard({ item }: { item: HostListingItem }) {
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

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-ink-900">{item.title}</h3>
        <p className="truncate text-sm text-ink-600">
          {item.location} · {formatMoney(item.pricePerNight)} per night
        </p>
        <p className="mt-1 text-xs text-ink-500">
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