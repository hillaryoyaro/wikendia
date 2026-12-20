import Link from "next/link";

import { plural } from "@/lib/utils/plural";
import { RatingStars } from "./rating-stars";
import { formatCount } from "@/lib/utils/utils";

const SIZES = {
  sm: { text: "text-xs", star: "h-3.5 w-3.5" },
  md: { text: "text-sm", star: "h-4 w-4" },
};

type RatingLineProps = {
  rating: number;
  count: number;
  size?: keyof typeof SIZES;
  href?: string; // makes the count a link to the reviews
};

export const RatingLine = ({ rating, count, size = "sm", href }: RatingLineProps) => {
  const { text, star } = SIZES[size];
  const countLabel = `(${formatCount(count)})`;

  return (
    <p className={`flex items-center gap-1.5 text-ink-700 ${text}`}>
      <span className="sr-only">
        {`${rating.toFixed(1)} out of 5 stars, ${plural(count, "review")}`}
      </span>

      <span aria-hidden="true" className="font-medium">
        {rating.toFixed(1)}
      </span>
      <RatingStars rating={rating} className={star} />

      {href ? (
        <Link
          href={href}
          aria-label={`See ${plural(count, "review")}`}
          className="text-brand-600 hover:underline"
        >
          {countLabel}
        </Link>
      ) : (
        <span aria-hidden="true" className="text-brand-600">
          {countLabel}
        </span>
      )}
    </p>
  );
};