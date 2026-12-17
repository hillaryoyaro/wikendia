import { plural } from "@/lib/utils/plural";
import { RatingStars } from "./rating-stars";

type RatingLineProps = { rating: number; count: number };

export const RatingLine = ({ rating, count }: RatingLineProps) => (
  <p
    role="img"
    aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${plural(count, "review")}`}
    className="flex items-center gap-1.5 text-xs text-ink-700"
  >
    <span className="font-semibold">{rating.toFixed(1)}</span>
    <RatingStars rating={rating} />
    <span className="text-brand-600">({count.toLocaleString("en-US")})</span>
  </p>
);