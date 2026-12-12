"use client";

import Link from "next/link";

import { SUPPORT_HREF } from "@/config/navigation.config";
import { GUEST_LIMITS, GUEST_ROWS, GUEST_TOGGLES } from "./guest-constants";
import { GuestCounter } from "./guest-counter";
import { ToggleRow } from "./toggle-row";
import type { GuestState } from "./search-types";

interface GuestPanelProps {
  guests: GuestState;
  onChange: (guests: GuestState) => void;
  onDone: () => void;
}

export function GuestPanel({ guests, onChange, onDone }: GuestPanelProps) {
  // One setter for every field. Nothing else changes when one counter changes.
  const update = <K extends keyof GuestState>(key: K, value: GuestState[K]) =>
    onChange({ ...guests, [key]: value });

  return (
    <div>
      <div className="divide-y divide-ink-200">
        {GUEST_ROWS.map(({ key, ...row }) => (
          <GuestCounter
            key={key}
            {...row}
            {...GUEST_LIMITS[key]}
            value={guests[key]}
            onChange={(value) => update(key, value)}
          />
        ))}
      </div>

      <div className="mt-2 border-t border-ink-200 pt-1">
        {GUEST_TOGGLES.map(({ key, title }) => (
          <ToggleRow
            key={key}
            id={`guest-toggle-${key}`}
            title={title}
            checked={guests[key]}
            onChange={(checked) => update(key, checked)}
          />
        ))}

        <p className="pb-3 text-xs text-ink-500">
          Assistance animals aren’t considered pets.{" "}
          <Link href={SUPPORT_HREF} className="font-medium text-brand-600 hover:underline">
            Read more about traveling with assistance animals
          </Link>
        </p>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="w-full rounded-xl bg-brand-500 px-4 py-2.5 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
      >
        Done
      </button>
    </div>
  );
}