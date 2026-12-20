import { plural } from "@/lib/utils/plural";
import {
  INFANT_MAX_AGE,
  MAX_ADULTS,
  MAX_CHILD_AGE,
  MAX_CHILDREN,
  MIN_ADULTS,
} from "./booking-rules";

// One entry per child. null = the age has not been chosen yet (forms only).
export type ChildAge = number | null;

export type GuestParty = {
  adults: number;
  childAges: ChildAge[];
  pets: boolean;
};

type PartyCore = Pick<GuestParty, "adults" | "childAges">;

// Ages offered in the dropdown: 0 ("Under 1") to 17.
export const CHILD_AGES: readonly number[] = Array.from(
  { length: MAX_CHILD_AGE + 1 },
  (_, age) => age
);

export const isValidAge = (age: unknown): age is number =>
  typeof age === "number" && Number.isInteger(age) && age >= 0 && age <= MAX_CHILD_AGE;

// Under 2 (ages 0 and 1) is an infant: sleeps in a cot, doesn't count toward capacity.
export const isInfantAge = (age: number) => age <= INFANT_MAX_AGE;

// The dropdown shows the ages in these two groups.
export const INFANT_AGES = CHILD_AGES.filter(isInfantAge);
export const OLDER_CHILD_AGES = CHILD_AGES.filter((age) => !isInfantAge(age));

export const hasMissingAges = (childAges: readonly ChildAge[]) =>
  childAges.some((age) => age === null);

// People who need a bed. Infants don't count. A child whose age isn't known yet does,
// so capacity is never under-counted.
export function countGuests({ adults, childAges }: PartyCore) {
  return adults + childAges.filter((age) => age === null || !isInfantAge(age)).length;
}

// Splits the children by chosen age. `pending` are children whose age isn't chosen yet.
export function summarizeChildren(childAges: readonly ChildAge[]) {
  let infants = 0;
  let children = 0;
  let pending = 0;

  for (const age of childAges) {
    if (age === null) pending++;
    else if (isInfantAge(age)) infants++;
    else children++;
  }
  return { infants, children, pending };
}

/* ========================= URL AND FORM VALUES ========================= */

const splitAges = (value?: string) =>
  value
    ? value
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
        .map(Number)
    : [];

// Strict, for the server action: any bad value rejects the whole list.
export function tryParseAges(value?: string): number[] | null {
  const ages = splitAges(value);
  return ages.length <= MAX_CHILDREN && ages.every(isValidAge) ? ages : null;
}

// Forgiving, for URLs: bad values are dropped instead of breaking the page.
export const parseAges = (value?: string) =>
  splitAges(value).filter(isValidAge).slice(0, MAX_CHILDREN);

// [5, null, 12] -> "5,12" (only chosen ages are written)
export const serializeAges = (childAges: readonly ChildAge[]) =>
  childAges.filter(isValidAge).join(",");

/* ========================= LABELS ========================= */

export const formatAge = (age: number) =>
  age === 0 ? "Under 1" : age === 1 ? "1 year old" : `${age} years old`;

export const infantsLabel = (count: number) => plural(count, "infant");

export const childrenLabel = (count: number) => (count === 1 ? "1 child" : `${count} children`);

// "2 adults · 1 infant · 2 children": for booking lists and confirmations.
export function describeParty({ adults, childAges }: PartyCore) {
  const { infants, children } = summarizeChildren(childAges);
  const parts = [plural(adults, "adult")];

  if (infants > 0) parts.push(infantsLabel(infants));
  if (children > 0) parts.push(childrenLabel(children));
  return parts.join(" · ");
}

/* ========================= VALIDATION ========================= */

// One check for the booking card and the server action. Returns a message, or null when valid.
export function getPartyProblem(party: PartyCore, maxGuests: number): string | null {
  const { adults, childAges } = party;

  if (!Number.isInteger(adults) || adults < MIN_ADULTS || adults > MAX_ADULTS) {
    return "Choose how many adults are coming.";
  }
  if (childAges.length > MAX_CHILDREN) return `You can add up to ${MAX_CHILDREN} children.`;
  if (hasMissingAges(childAges)) return "Select the age of each child.";
  if (countGuests(party) > maxGuests) return `This place sleeps up to ${maxGuests} guests.`;

  return null;
}