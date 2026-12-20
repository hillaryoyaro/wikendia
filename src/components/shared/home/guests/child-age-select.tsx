"use client";

import { CircleAlert } from "lucide-react";

import { INFANT_MAX_AGE, MAX_CHILD_AGE } from "@/features/reservations/domain/booking-rules";
import {
  formatAge,
  INFANT_AGES,
  OLDER_CHILD_AGES,
  type ChildAge,
} from "@/features/reservations/domain/guests";

type ChildAgeSelectProps = {
  id: string;
  index: number; // 0-based position of the child
  value: ChildAge;
  invalid?: boolean;
  onChange: (age: ChildAge) => void;
};

const AgeOptions = ({ ages }: { ages: readonly number[] }) => (
  <>
    {ages.map((age) => (
      <option key={age} value={age}>
        {formatAge(age)}
      </option>
    ))}
  </>
);

export function ChildAgeSelect({ id, index, value, invalid = false, onChange }: ChildAgeSelectProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs font-medium text-ink-700">
        Child {index + 1}
      </label>

      <select
        id={id}
        value={value ?? ""}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        onChange={(event) =>
          onChange(event.target.value === "" ? null : Number(event.target.value))
        }
        className={`w-full rounded-xl border bg-surface px-3 py-2.5 text-sm text-ink-800 outline-none focus:ring-2 ${
          invalid
            ? "border-red-500 ring-1 ring-red-500 focus:ring-red-300"
            : "border-ink-300 focus:ring-brand-300"
        }`}
      >
        <option value="">Age needed</option>

        <optgroup label={`Infant (under ${INFANT_MAX_AGE + 1})`}>
          <AgeOptions ages={INFANT_AGES} />
        </optgroup>

        <optgroup label={`Child (${INFANT_MAX_AGE + 1} to ${MAX_CHILD_AGE})`}>
          <AgeOptions ages={OLDER_CHILD_AGES} />
        </optgroup>
      </select>

      {invalid && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 flex items-center gap-1 text-xs font-medium text-red-600"
        >
          <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Select age
        </p>
      )}
    </div>
  );
}