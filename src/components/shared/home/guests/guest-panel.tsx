"use client";

import Link from "next/link";

import { GuestFields } from "@/components/shared/home/guests/guest-fields";
import type { GuestState } from "@/components/shared/home/guests/guest-state";
import { SUPPORT_HREF } from "@/config/navigation.config";
import { hasMissingAges } from "@/features/reservations/domain/guests";
import { GUEST_FIELDS_ID } from "../search/search-constants";

interface GuestPanelProps {
  guests: GuestState;
  onChange: (guests: GuestState) => void;
  onDone: () => void;
}

export function GuestPanel({ guests, onChange, onDone }: GuestPanelProps) {
  // Adults and rooms always have a value, so the only thing that can be missing is an age.
  const missingAge = hasMissingAges(guests.childAges);

  return (
    <div>
      {/* showErrors: an empty age shows "Select age" right away, not only after Done */}
      <GuestFields idPrefix={GUEST_FIELDS_ID} value={guests} onChange={onChange} showErrors />

      {guests.pets && (
        <p className="pb-2 text-xs text-ink-500">Only places that allow pets are shown.</p>
      )}

      <p className="pb-3 text-xs text-ink-500">
        Assistance animals aren’t considered pets.{" "}
        <Link href={SUPPORT_HREF} className="font-medium text-brand-600 hover:underline">
          Read more about traveling with assistance animals
        </Link>
      </p>

      {missingAge && (
        <p id="guest-done-hint" role="status" className="pb-2 text-xs font-medium text-red-600">
          Select the age of every child to continue.
        </p>
      )}

      <button
        type="button"
        onClick={onDone}
        disabled={missingAge}
        aria-describedby={missingAge ? "guest-done-hint" : undefined}
        className="w-full rounded-xl bg-brand-500 px-4 py-2.5 font-semibold text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 enabled:hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Done
      </button>
    </div>
  );
}