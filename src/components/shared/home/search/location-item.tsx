import { MapPin } from "lucide-react";

import type { Destination } from "./locations";

type LocationItemProps = { destination: Destination; onSelect: (name: string) => void };

export function LocationItem({ destination, onSelect }: LocationItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(destination.name)}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-ink-100"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <MapPin className="h-5 w-5" aria-hidden="true" />
      </span>

      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-ink-900">{destination.name}</span>
        <span className="block truncate text-xs text-ink-500">{destination.region}</span>
      </span>
    </button>
  );
}