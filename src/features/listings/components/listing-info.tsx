import { format } from "date-fns";

import { UserAvatar } from "@/components/shared/header/navbar/user-avatar";
import { getCategoryLabel } from "@/config/listing.config";
import { plural } from "@/lib/utils/plural";
import type { ListingDetail } from "../types";

export function ListingInfo({ listing }: { listing: ListingDetail }) {
  const { host } = listing;

  return (
    <div>
      <h2 className="text-xl font-semibold text-ink-900">
        {getCategoryLabel(listing.category)} stay in {listing.location}
      </h2>

      <p className="mt-1 text-sm text-ink-600">
        {[
          plural(listing.guestCount, "guest"),
          plural(listing.roomCount, "room"),
          plural(listing.bathroomCount, "bathroom"),
        ].join(" · ")}
      </p>

      <div className="my-6 flex items-center gap-3 border-y border-ink-200 py-5">
        {/* The host's email is never loaded, so the avatar falls back to the name's initials. */}
        <UserAvatar user={{ name: host.name, email: "", image: host.image }} className="h-12 w-12" />
        <div>
          <p className="font-medium text-ink-900">Hosted by {host.name ?? "your host"}</p>
          <p className="text-sm text-ink-500">Hosting since {format(host.since, "yyyy")}</p>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-ink-900">About this place</h3>
      <p className="mt-2 whitespace-pre-line text-ink-700">{listing.description}</p>
    </div>
  );
}