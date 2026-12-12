import { format, isValid, parse } from "date-fns";
import type { DateRange } from "react-day-picker";

import { GUEST_LIMITS } from "./guest-constants";
import { DEFAULT_GUESTS } from "./search-constants";
import type { GuestKey, GuestState, SearchQuery } from "./search-types";

const ISO_DAY = "yyyy-MM-dd";
const COUNT_KEYS = Object.keys(GUEST_LIMITS) as GuestKey[];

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

function toCount(value: string | undefined, fallback: number, min: number, max: number) {
  const number = Number(value);
  if (!value || !Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(number)));
}

const isOn = (value?: string) => value === "1" || value === "true";

export function parseSearchQuery(query: SearchQuery): SearchState {
  const from = parseDay(query.checkIn);
  const to = parseDay(query.checkOut);

  const counts = Object.fromEntries(
    COUNT_KEYS.map((key) => [
      key,
      toCount(
        key === "adults" ? (query.adults ?? query.guests) : query[key],
        DEFAULT_GUESTS[key],
        GUEST_LIMITS[key].min,
        GUEST_LIMITS[key].max
      ),
    ])
  ) as Record<GuestKey, number>;

  return {
    location: query.location?.trim() ?? "",
    range: from ? { from, to: to && to > from ? to : undefined } : undefined,
    guests: { ...counts, pets: isOn(query.pets), work: isOn(query.work) },
  };
}

/* ========================= WRITE ========================= */

// Changing what counts as a guest (for example excluding infants) is a one-line edit here.
export const getTotalGuests = (guests: GuestState) =>
  guests.adults + guests.children + guests.infants;

export function buildSearchQuery({ location, range, guests }: SearchState) {
  const params = new URLSearchParams();

  if (location.trim()) params.set("location", location.trim());
  if (range?.from) params.set("checkIn", format(range.from, ISO_DAY));
  if (range?.to) params.set("checkOut", format(range.to, ISO_DAY));

  params.set("guests", String(getTotalGuests(guests)));
  COUNT_KEYS.forEach((key) => params.set(key, String(guests[key])));

  if (guests.pets) params.set("pets", "1");
  if (guests.work) params.set("work", "1");

  return params;
}

/* ========================= LABELS ========================= */

export function getDateLabel(range: DateRange | undefined, empty = "Add dates") {
  if (!range?.from) return empty;
  if (!range.to) return format(range.from, "MMM d");
  return `${format(range.from, "MMM d")} – ${format(range.to, "MMM d")}`;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

// "2 guests · 1 room", with "pets" appended when that switch is on.
export function getGuestLabel(guests: GuestState) {
  const parts = [plural(getTotalGuests(guests), "guest"), plural(guests.rooms, "room")];
  if (guests.pets) parts.push("pets");
  return parts.join(" · ");
}