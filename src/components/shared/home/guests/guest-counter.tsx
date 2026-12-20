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
  "h-8 w-8 rounded-full border border-ink-300 text-ink-700 transition hover:border-ink-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink-300";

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
      <div>
        <p className="font-medium text-ink-900">{title}</p>
        {subtitle && <p className="text-sm text-ink-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={BUTTON}
        >
          −
        </button>

        <span className="w-6 text-center text-ink-900" aria-live="polite">
          {value}
        </span>

        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={BUTTON}
        >
          +
        </button>
      </div>
    </div>
  );
}