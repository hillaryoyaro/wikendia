import { format } from "date-fns";
import { Check } from "lucide-react";

import { UserAvatar } from "@/components/shared/header/navbar/user-avatar";
import { getAmenityLabel, getCategoryLabel } from "@/config/listing.config";
import { plural } from "@/lib/utils/plural";
import type { ListingDetail } from "../types";
import { RatingStars } from "./rating-stars";
import { formatCount } from "@/lib/utils/utils";
import { SocialProof } from "./social-proof";

export function ListingInfo({ listing }: { listing: ListingDetail }) {
  const { host } = listing;
  const hasReviews = listing.rating != null && listing.reviewCount > 0;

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

      {hasReviews && (
        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-ink-200 p-4">
          <p className="text-4xl font-semibold text-ink-900">{listing.rating!.toFixed(1)}</p>

          <div className="space-y-1">
            <RatingStars rating={listing.rating!} className="h-5 w-5" />
            <p className="text-sm text-ink-600">
              {formatCount(listing.reviewCount)} {listing.reviewCount === 1 ? "review" : "reviews"}
            </p>
            <SocialProof count={listing.recentBookings} />
          </div>
        </div>
      )}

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

      {listing.amenities.length > 0 && (
        <>
          <h3 className="mt-8 text-lg font-semibold text-ink-900">What this place offers</h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {listing.amenities.map((id) => (
              <li key={id} className="flex items-center gap-2 text-ink-700">
                <Check className="h-4 w-4 text-brand-500" aria-hidden="true" />
                {getAmenityLabel(id)}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}