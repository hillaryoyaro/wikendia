"use client";

import { MAX_CHILD_AGE } from "@/features/reservations/domain/booking-rules";
import type { ChildAge } from "@/features/reservations/domain/guests";
import { ChildAgeSelect } from "./child-age-select";
import { GuestCounter } from "./guest-counter";
import { ageSelectId, GUEST_LIMITS, resizeAges } from "./guest-state";

type ChildrenSectionProps = {
  idPrefix: string;
  childAges: ChildAge[];
  showErrors: boolean;
  onChange: (childAges: ChildAge[]) => void;
};

export function ChildrenSection({ idPrefix, childAges, showErrors, onChange }: ChildrenSectionProps) {
  const { min, max } = GUEST_LIMITS.children;

  const setAge = (index: number, age: ChildAge) =>
    onChange(childAges.map((current, position) => (position === index ? age : current)));

  return (
    <div>
      <GuestCounter
        title="Children"
        subtitle={`0 to ${MAX_CHILD_AGE} years old`}
        value={childAges.length}
        min={min}
        max={max}
        onChange={(count) => onChange(resizeAges(childAges, count))}
      />

      {childAges.length > 0 && (
        <div className="pb-3">
          <p className="mb-3 text-xs text-ink-500">
            To find you a place to stay that fits your entire group along with correct prices, we
            need to know how old your child will be at check-out
          </p>

          <div className="grid grid-cols-2 gap-3">
            {childAges.map((age, index) => (
              <ChildAgeSelect
                key={index}
                id={ageSelectId(idPrefix, index)}
                index={index}
                value={age}
                invalid={showErrors && age === null}
                onChange={(next) => setAge(index, next)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}