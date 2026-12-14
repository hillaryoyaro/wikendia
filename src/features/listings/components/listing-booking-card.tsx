"use client";

import { useActionState, useMemo, useState } from "react";
import { addDays, differenceInCalendarDays, format, isSameDay, startOfToday } from "date-fns";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";
import {
  reserveListing,
  type ReserveState,
} from "@/features/reservations/actions/reserve-listing";
import { localDayFromString, toDayString } from "@/lib/utils/day";
import { formatMoney } from "@/lib/utils/money";
import { plural } from "@/lib/utils/plural";
import type { BookedRange } from "../types";

type ListingBookingCardProps = {
  listingId: string;
  pricePerNight: number;
  maxGuests: number;
  bookedRanges: BookedRange[];
  initial: { checkIn?: string; checkOut?: string; guests?: string };
};

const DATE_BOX =
  "flex flex-col rounded-xl border border-ink-300 px-3 py-2 text-left transition hover:border-ink-900";

const FIRST_STATE: ReserveState = { success: false };

export function ListingBookingCard({
  listingId,
  pricePerNight,
  maxGuests,
  bookedRanges,
  initial,
}: ListingBookingCardProps) {
  const [state, formAction, pending] = useActionState(reserveListing, FIRST_STATE);

  const [range, setRange] = useState<DateRange | undefined>(() => {
    const from = localDayFromString(initial.checkIn);
    const to = localDayFromString(initial.checkOut);
    return from ? { from, to: to && to > from ? to : undefined } : undefined;
  });
  const [guests, setGuests] = useState(() =>
    Math.min(maxGuests, Math.max(1, Number(initial.guests) || 1))
  );
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Booked nights as inclusive [from, to] ranges for the calendar.
  const blocked = useMemo(
    () =>
      bookedRanges.flatMap(({ from, to }) => {
        const start = localDayFromString(from);
        const end = localDayFromString(to);
        return start && end ? [{ from: start, to: addDays(end, -1) }] : [];
      }),
    [bookedRanges]
  );

  // A stay overlaps when it starts before a booked night ends and ends after one begins.
  const hitsBooked = (next: DateRange) =>
    !!next.from && !!next.to && blocked.some((b) => next.from! <= b.to && next.to! > b.from);

  const handleSelect = (next: DateRange | undefined) => {
    setNotice(null);

    // Same-day check-in and check-out is not a stay: wait for the check-out.
    const value: DateRange | undefined =
      next?.from && next.to && isSameDay(next.from, next.to) ? { from: next.from } : next;

    if (value && hitsBooked(value)) {
      setRange({ from: value.from });
      setNotice("Those dates include a night that is already booked.");
      return;
    }

    setRange(value);
    if (value?.from && value.to) setCalendarOpen(false);
  };

  const nights = range?.from && range.to ? differenceInCalendarDays(range.to, range.from) : 0;
  const total = nights * pricePerNight;
  const message = notice ?? state.message;

  const dateLabel = (date?: Date) => (date ? format(date, "MMM d, yyyy") : "Add date");

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-ink-200 bg-surface p-5 shadow-lg"
    >
      <p className="text-xl font-semibold text-ink-900">
        {formatMoney(pricePerNight)} <span className="text-sm font-normal text-ink-600">night</span>
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setCalendarOpen((open) => !open)} className={DATE_BOX}>
          <span className="text-[11px] font-semibold uppercase text-ink-900">Check-in</span>
          <span className="text-sm text-ink-700">{dateLabel(range?.from)}</span>
        </button>
        <button type="button" onClick={() => setCalendarOpen((open) => !open)} className={DATE_BOX}>
          <span className="text-[11px] font-semibold uppercase text-ink-900">Check-out</span>
          <span className="text-sm text-ink-700">{dateLabel(range?.to)}</span>
        </button>
      </div>

      {calendarOpen && (
        <div className="mt-3 flex justify-center rounded-2xl border border-ink-200 p-2">
          <Calendar
            mode="range"
            selected={range}
            onSelect={handleSelect}
            defaultMonth={range?.from}
            numberOfMonths={1}
            disabled={[{ before: startOfToday() }, ...blocked]}
          />
        </div>
      )}

      <div className="mt-2">
        <label htmlFor="booking-guests" className="sr-only">
          Guests
        </label>
        <select
          id="booking-guests"
          value={guests}
          onChange={(event) => setGuests(Number(event.target.value))}
          className="w-full rounded-xl border border-ink-300 bg-surface px-3 py-3 text-sm text-ink-800 outline-none focus:ring-2 focus:ring-brand-300"
        >
          {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>
              {plural(count, "guest")}
            </option>
          ))}
        </select>
      </div>

      <input type="hidden" name="listingId" value={listingId} />
      <input type="hidden" name="checkIn" value={range?.from ? toDayString(range.from) : ""} />
      <input type="hidden" name="checkOut" value={range?.to ? toDayString(range.to) : ""} />
      <input type="hidden" name="guests" value={guests} />

      {message && (
        <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-600">
          {message}
        </p>
      )}

      {/* Without dates the button opens the calendar instead of failing a submit. */}
      <button
        type={nights > 0 ? "submit" : "button"}
        onClick={nights > 0 ? undefined : () => setCalendarOpen(true)}
        disabled={pending}
        className="mt-4 w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Reserving..." : nights > 0 ? "Reserve" : "Check availability"}
      </button>

      {nights > 0 && (
        <div className="mt-4 space-y-2 text-sm text-ink-700">
          <p className="text-center text-xs text-ink-500">You won’t be charged yet</p>
          <div className="flex justify-between">
            <span>
              {formatMoney(pricePerNight)} × {plural(nights, "night")}
            </span>
            <span>{formatMoney(total)}</span>
          </div>
          <div className="flex justify-between border-t border-ink-200 pt-3 font-semibold text-ink-900">
            <span>Total</span>
            <span>{formatMoney(total)}</span>
          </div>
        </div>
      )}
    </form>
  );
}