import {
  MAX_ADULTS,
  MAX_CHILDREN,
  MAX_ROOMS,
  MIN_ADULTS,
  MIN_ROOMS,
} from "@/features/reservations/domain/booking-rules";
import {
  childrenLabel,
  countGuests,
  infantsLabel,
  parseAges,
  serializeAges,
  summarizeChildren,
  type ChildAge,
  type GuestParty,
} from "@/features/reservations/domain/guests";
import { plural } from "@/lib/utils/plural";

export type GuestToggleKey = "holiday" | "pets";

export type GuestState = GuestParty & { rooms: number; holiday: boolean };

export const DEFAULT_GUESTS: GuestState = {
  adults: 2,
  childAges: [],
  rooms: 1,
  pets: false,
  holiday: false,
};

export const GUEST_LIMITS = {
  adults: { min: MIN_ADULTS, max: MAX_ADULTS },
  children: { min: 0, max: MAX_CHILDREN },
  rooms: { min: MIN_ROOMS, max: MAX_ROOMS },
} as const;

// DOM id of a child's age dropdown, so a form can focus the first one that is empty.
export const ageSelectId = (idPrefix: string, index: number) => `${idPrefix}-age-${index}`;

// Grows or shrinks the list of ages. New children start with no age chosen.
export function resizeAges(childAges: readonly ChildAge[], count: number): ChildAge[] {
  if (count <= childAges.length) return childAges.slice(0, count);

  return [
    ...childAges,
    ...Array.from({ length: count - childAges.length }, (): ChildAge => null),
  ];
}

/* ========================= URL ========================= */

type GuestQuery = Partial<
  Record<"adults" | "guests" | "ages" | "rooms" | "pets" | "holiday", string>
>;

const isOn = (value?: string) => value === "1" || value === "true";

function toCount(value: string | undefined, fallback: number, min: number, max: number) {
  const number = Number(value);
  if (!value || !Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(number)));
}

export function parseGuests(query: GuestQuery): GuestState {
  return {
    // Older links used `guests` for the adult count.
    adults: toCount(
      query.adults ?? query.guests,
      DEFAULT_GUESTS.adults,
      GUEST_LIMITS.adults.min,
      GUEST_LIMITS.adults.max
    ),
    childAges: parseAges(query.ages),
    rooms: toCount(
      query.rooms,
      DEFAULT_GUESTS.rooms,
      GUEST_LIMITS.rooms.min,
      GUEST_LIMITS.rooms.max
    ),
    pets: isOn(query.pets),
    holiday: isOn(query.holiday),
  };
}

// `guests` is the capacity total the listings page filters on.
export function writeGuests(params: URLSearchParams, guests: GuestState) {
  params.set("guests", String(countGuests(guests)));
  params.set("adults", String(guests.adults));
  params.set("rooms", String(guests.rooms));

  const ages = serializeAges(guests.childAges);
  if (ages) params.set("ages", ages);

  if (guests.pets) params.set("pets", "1");
  if (guests.holiday) params.set("holiday", "1");
}

/* ========================= LABEL ========================= */

// "2 adults · 1 infant · 2 children · 1 room · pets"
// A child only appears here once their age is chosen: under 2 reads "infant", 2 to 17 "child".
export function getGuestLabel(guests: GuestState, { showRooms = true } = {}) {
  const { infants, children } = summarizeChildren(guests.childAges);
  const parts = [plural(guests.adults, "adult")];

  if (infants > 0) parts.push(infantsLabel(infants));
  if (children > 0) parts.push(childrenLabel(children));
  if (showRooms) parts.push(plural(guests.rooms, "room"));
  if (guests.pets) parts.push("pets");

  return parts.join(" · ");
}