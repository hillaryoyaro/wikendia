
"use client";

type GuestCounterProps = {
  title: string;
  subtitle?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  className?: string;
};

const BUTTON =
  "flex h-9 w-9 items-center justify-center rounded-md border border-ink-300 bg-surface text-lg font-medium text-ink-700 transition hover:border-ink-900 hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink-300 disabled:hover:bg-surface";

export function GuestCounter({
  title,
  subtitle,
  value,
  min,
  max,
  onChange,
  className = "",
}: GuestCounterProps) {
  const label = title.toLowerCase();

  return (
    <div className={`flex items-center justify-between py-3 ${className}`}>
      {/* Guest information */}
      <div>
        <p className="font-medium text-ink-900">{title}</p>

        {subtitle && (
          <p className="text-sm text-ink-500">{subtitle}</p>
        )}
      </div>

      {/* Counter controls */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className={BUTTON}
        >
          −
        </button>

        <span
          className="w-6 text-center tabular-nums text-ink-900"
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className={BUTTON}
        >
          +
        </button>
      </div>
    </div>
  );
}
