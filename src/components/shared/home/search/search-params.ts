import { format, isValid, parse } from "date-fns";
import type { DateRange } from "react-day-picker";

;
import { countGuests } from "@/features/reservations/domain/guests";
import type { GuestState, SearchQuery } from "./search-types";
import { getGuestLabel, parseGuests, writeGuests } from "../guests/guest-state";

const ISO_DAY = "yyyy-MM-dd";

export type SearchState = {
  location: string;
  range: DateRange | undefined;
  guests: GuestState;
};

/* ========================= READ ========================= */

// Local-time parse, so "2026-05-10" is May 10 in every timezone.
function parseDay(value?: string) {
  if (!value) return undefined;
  const date = parse(value, ISO_DAY, new Date());
  return isValid(date) ? date : undefined;
}

export function parseSearchQuery(query: SearchQuery): SearchState {
  const from = parseDay(query.checkIn);
  const to = parseDay(query.checkOut);

  return {
    location: query.location?.trim() ?? "",
    range: from ? { from, to: to && to > from ? to : undefined } : undefined,
    guests: parseGuests(query),
  };
}

/* ========================= WRITE ========================= */

// Capacity total: adults plus children aged 2 and over (infants are free and don't count).
export const getTotalGuests = (guests: GuestState) => countGuests(guests);

export function buildSearchQuery({ location, range, guests }: SearchState) {
  const params = new URLSearchParams();

  if (location.trim()) params.set("location", location.trim());
  if (range?.from) params.set("checkIn", format(range.from, ISO_DAY));
  if (range?.to) params.set("checkOut", format(range.to, ISO_DAY));

  writeGuests(params, guests);
  return params;
}

/* ========================= LABELS ========================= */

export function getDateLabel(range: DateRange | undefined, empty = "Add dates") {
  if (!range?.from) return empty;
  if (!range.to) return format(range.from, "MMM d");
  return `${format(range.from, "MMM d")} – ${format(range.to, "MMM d")}`;
}

// Re-exported so the sticky bar's existing import keeps working.
export { getGuestLabel };