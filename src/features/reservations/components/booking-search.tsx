
"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";

type GuestCounts = {
  adults: number;
  children: number;
  infants: number;
  pets: number;
};

const DEFAULT_GUESTS: GuestCounts = {
  adults: 1,
  children: 0,
  infants: 0,
  pets: 0,
};

// Format dates using local calendar values, avoiding UTC date shifts.
function formatDate(date?: Date): string {
  if (!date) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseDate(value: string | null): Date | undefined {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  // Reject invalid dates such as 2026-02-31.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return undefined;
  }

  return date;
}

function getInitialRange(params: URLSearchParams): DateRange | undefined {
  const from = parseDate(params.get("checkin"));
  const to = parseDate(params.get("checkout"));

  if (!from) return undefined;

  return { from, to };
}

function getInitialGuests(params: URLSearchParams): GuestCounts {
  const readCount = (key: keyof GuestCounts, fallback: number) => {
    const value = Number(params.get(key));
    return Number.isInteger(value) && value >= 0 ? value : fallback;
  };

  return {
    adults: Math.max(1, readCount("adults", DEFAULT_GUESTS.adults)),
    children: readCount("children", 0),
    infants: readCount("infants", 0),
    pets: readCount("pets", 0),
  };
}

export default function BookingSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(
    () => getInitialRange(new URLSearchParams(searchParams.toString()))
  );

  const [guests, setGuests] = React.useState<GuestCounts>(() =>
    getInitialGuests(new URLSearchParams(searchParams.toString()))
  );

  const [calendarOpen, setCalendarOpen] = React.useState(true);
  const [guestsOpen, setGuestsOpen] = React.useState(false);

  // Keep the component in sync when the URL changes.
  React.useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());

    setDateRange(getInitialRange(params));
    setGuests(getInitialGuests(params));
  }, [searchParams]);

  // Update the URL without reloading the page.
  const updateUrl = React.useCallback(
    (range: DateRange | undefined, guestCounts: GuestCounts) => {
      const params = new URLSearchParams(searchParams.toString());

      if (range?.from) {
        params.set("checkin", formatDate(range.from));
      } else {
        params.delete("checkin");
      }

      if (range?.to) {
        params.set("checkout", formatDate(range.to));
      } else {
        params.delete("checkout");
      }

      params.set("adults", String(guestCounts.adults));
      params.set("children", String(guestCounts.children));
      params.set("infants", String(guestCounts.infants));
      params.set("pets", String(guestCounts.pets));

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  // Handle check-in and check-out selection.
  const handleDateSelect = (range: DateRange | undefined) => {
    setDateRange(range);
    updateUrl(range, guests);
  };

  // Handle guest count changes.
  const updateGuestCount = (
    type: keyof GuestCounts,
    amount: number
  ) => {
    const minimum = type === "adults" ? 1 : 0;

    const updatedGuests = {
      ...guests,
      [type]: Math.max(minimum, guests[type] + amount),
    };

    setGuests(updatedGuests);
    updateUrl(dateRange, updatedGuests);
  };

  const totalGuests =
    guests.adults + guests.children + guests.infants;

  const formatDisplayDate = (date?: Date) => {
    if (!date) return "Add date";

    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="w-full rounded-2xl border border-[#E5EAE6] bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Check-in */}
        <button
          type="button"
          onClick={() => {
            setCalendarOpen(true);
            setGuestsOpen(false);
          }}
          className="rounded-xl border border-[#E5EAE6] p-4 text-left transition hover:border-[#17362D]"
        >
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#64736B]">
            Check-in
          </span>

          <span className="mt-1 block font-semibold text-[#17362D]">
            {formatDisplayDate(dateRange?.from)}
          </span>
        </button>

        {/* Check-out */}
        <button
          type="button"
          onClick={() => {
            setCalendarOpen(true);
            setGuestsOpen(false);
          }}
          className="rounded-xl border border-[#E5EAE6] p-4 text-left transition hover:border-[#17362D]"
        >
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#64736B]">
            Check-out
          </span>

          <span className="mt-1 block font-semibold text-[#17362D]">
            {formatDisplayDate(dateRange?.to)}
          </span>
        </button>

        {/* Guests */}
        <button
          type="button"
          onClick={() => {
            setGuestsOpen(!guestsOpen);
            setCalendarOpen(false);
          }}
          className="rounded-xl border border-[#E5EAE6] p-4 text-left transition hover:border-[#17362D]"
        >
          <span className="block text-xs font-semibold uppercase tracking-wide text-[#64736B]">
            Guests
          </span>

          <span className="mt-1 block font-semibold text-[#17362D]">
            {totalGuests} guests
            {guests.pets > 0 ? `, ${guests.pets} pets` : ""}
          </span>
        </button>
      </div>

      {/* Calendar */}
      {calendarOpen && (
        <div className="mt-6 border-t border-[#E5EAE6] pt-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-[#17362D]">
                Select your dates
              </h3>

              <p className="mt-1 text-sm text-[#64736B]">
                Choose your check-in and check-out dates.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDateRange(undefined)}
              className="text-sm font-medium text-[#64736B] underline hover:text-[#17362D]"
            >
              Clear dates
            </button>
          </div>

          <div className="flex justify-center">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={handleDateSelect}
              numberOfMonths={2}
              disabled={{ before: new Date() }}
              defaultMonth={dateRange?.from ?? new Date()}
              className="wikendia-calendar"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#64736B]">
              {dateRange?.from && dateRange?.to
                ? `${formatDisplayDate(dateRange.from)} – ${formatDisplayDate(dateRange.to)}`
                : dateRange?.from
                  ? "Now select your check-out date."
                  : "No dates selected."}
            </p>

            <button
              type="button"
              onClick={() => setCalendarOpen(false)}
              disabled={!dateRange?.from || !dateRange?.to}
              className="rounded-lg bg-[#17362D] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#244B3E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Guest selector */}
      {guestsOpen && (
        <div className="mt-6 border-t border-[#E5EAE6] pt-5">
          <h3 className="mb-4 font-semibold text-[#17362D]">
            Who is travelling?
          </h3>

          <div className="space-y-4">
            {(
              [
                ["adults", "Adults", "Ages 13 or above"],
                ["children", "Children", "Ages 2–12"],
                ["infants", "Infants", "Under 2"],
                ["pets", "Pets", "Travelling with pets"],
              ] as const
            ).map(([key, label, description]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-[#17362D]">{label}</p>
                  <p className="text-sm text-[#64736B]">{description}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateGuestCount(key, -1)}
                    disabled={guests[key] <= (key === "adults" ? 1 : 0)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5DF] text-lg text-[#17362D] disabled:opacity-30"
                    aria-label={`Remove one ${label.toLowerCase()}`}
                  >
                    −
                  </button>

                  <span className="w-5 text-center font-medium text-[#17362D]">
                    {guests[key]}
                  </span>

                  <button
                    type="button"
                    onClick={() => updateGuestCount(key, 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE5DF] text-lg text-[#17362D]"
                    aria-label={`Add one ${label.toLowerCase()}`}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => setGuestsOpen(false)}
              className="rounded-lg bg-[#17362D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#244B3E]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Search summary */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAE6] pt-5">
        <div className="text-sm text-[#64736B]">
          {dateRange?.from && dateRange?.to ? (
            <span>
              {formatDisplayDate(dateRange.from)} –{" "}
              {formatDisplayDate(dateRange.to)} · {totalGuests} guests
            </span>
          ) : (
            <span>Select your dates and guests to continue.</span>
          )}
        </div>

        <button
          type="button"
          disabled={!dateRange?.from || !dateRange?.to}
          onClick={() => {
            updateUrl(dateRange, guests);
            setCalendarOpen(false);
            setGuestsOpen(false);
          }}
          className="rounded-lg bg-[#17362D] px-7 py-3 font-semibold text-white transition hover:bg-[#244B3E] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Search stays
        </button>
      </div>
    </section>
  );
}
