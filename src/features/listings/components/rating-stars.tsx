import { Star } from "lucide-react";

type RatingStarsProps = { rating: number; className?: string };

export const RatingStars = ({ rating, className = "h-3.5 w-3.5" }: RatingStarsProps) => (
  <span className="inline-flex" aria-hidden="true">
    {Array.from({ length: 5 }, (_, index) => {
      const fill = Math.min(1, Math.max(0, rating - index));

      return (
        <span key={index} className="relative inline-block">
          <Star className={`${className} text-amber-500`} />
          <span
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${fill * 100}%` }}
          >
            <Star className={`${className} fill-amber-500 text-amber-500`} />
          </span>
        </span>
      );
    })}
  </span>
);