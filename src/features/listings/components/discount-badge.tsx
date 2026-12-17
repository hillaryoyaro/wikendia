type DiscountBadgeProps = { percent: number; className?: string };

export const DiscountBadge = ({ percent, className = "" }: DiscountBadgeProps) =>
  percent > 0 ? (
    <span
      className={`rounded-md bg-red-700 px-2 py-1 text-xs font-bold text-white shadow-sm ${className}`}
    >
      {percent}% off
    </span>
  ) : null;