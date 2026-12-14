import { isValid, parse } from "date-fns";

const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 86_400_000;
const pad = (value: number) => String(value).padStart(2, "0");

// Local calendar day -> "yyyy-MM-dd" (what the browser sends).
export const toDayString = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// "yyyy-MM-dd" -> that day at UTC midnight (what the database stores).
export function parseDayString(value?: string): Date | undefined {
  if (!value || !DAY.test(value)) return undefined;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    ? date
    : undefined;
}

// UTC-midnight Date -> "yyyy-MM-dd".
export const utcDayString = (date: Date) => date.toISOString().slice(0, 10);

// "yyyy-MM-dd" -> local midnight (for calendars).
export function localDayFromString(value?: string): Date | undefined {
  if (!value || !DAY.test(value)) return undefined;
  const date = parse(value, "yyyy-MM-dd", new Date());
  return isValid(date) ? date : undefined;
}

// A local Date (like getNextWeekend returns) -> the same calendar day at UTC midnight.
export const localDayToUtc = (date: Date) =>
  new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

export const countNights = (from: Date, to: Date) =>
  Math.round((to.getTime() - from.getTime()) / MS_PER_DAY);