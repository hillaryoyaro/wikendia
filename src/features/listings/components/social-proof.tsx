import { LISTING_SOCIAL_PROOF } from "@/config/listing.config";
import { formatCount } from "@/lib/utils/utils";

// Hidden until there are enough real bookings for the number to mean something.
export const SocialProof = ({ count = 0 }: { count?: number }) =>
  count >= LISTING_SOCIAL_PROOF.minBookings ? (
    <p className="text-xs text-ink-500">
      <span className="font-medium text-ink-700">{formatCount(count)}</span> booked in past month
    </p>
  ) : null;