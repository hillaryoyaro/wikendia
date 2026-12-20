"use client";

import { MAX_CHILD_AGE } from "@/features/reservations/domain/booking-rules";
import { ChildrenSection } from "./children-section";
import { GuestCounter } from "./guest-counter";
import { GUEST_LIMITS, type GuestState, type GuestToggleKey } from "./guest-state";
import { ToggleRow } from "./toggle-row";

const TOGGLE_TITLES: Record<GuestToggleKey, string> = {
  holiday: "Traveling for holiday?",
  pets: "Traveling with pets?",
};

type GuestFieldsProps = {
  idPrefix: string; // keeps DOM ids unique when two forms are on one page
  value: GuestState;
  onChange: (next: GuestState) => void;
  showErrors?: boolean;
  fields?: { rooms?: boolean; toggles?: GuestToggleKey[] };
};

export function GuestFields({
  idPrefix,
  value,
  onChange,
  showErrors = false,
  fields = {},
}: GuestFieldsProps) {
  const { rooms = true, toggles = ["holiday", "pets"] } = fields;

  // One setter for every field. Nothing else changes when one field changes.
  const update = <K extends keyof GuestState>(key: K, next: GuestState[K]) =>
    onChange({ ...value, [key]: next });

  return (
    <div>
      <div className="divide-y divide-ink-200">
        <GuestCounter
          title="Adults"
          subtitle={`Ages ${MAX_CHILD_AGE + 1} or above`}
          value={value.adults}
          {...GUEST_LIMITS.adults}
          onChange={(adults) => update("adults", adults)}
          className="pt-0"
        />

        <ChildrenSection
          idPrefix={idPrefix}
          childAges={value.childAges}
          showErrors={showErrors}
          onChange={(childAges) => update("childAges", childAges)}
        />

        {rooms && (
          <GuestCounter
            title="Rooms"
            value={value.rooms}
            {...GUEST_LIMITS.rooms}
            onChange={(count) => update("rooms", count)}
          />
        )}
      </div>

      {toggles.length > 0 && (
        <div className="mt-2 border-t border-ink-200 pt-1">
          {toggles.map((key) => (
            <ToggleRow
              key={key}
              id={`${idPrefix}-toggle-${key}`}
              title={TOGGLE_TITLES[key]}
              checked={value[key]}
              onChange={(checked) => update(key, checked)}
            />
          ))}
        </div>
      )}
    </div>
  );
}