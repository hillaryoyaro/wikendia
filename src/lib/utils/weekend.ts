import { addDays, nextFriday, startOfDay } from "date-fns";

// The coming Friday to Sunday: two nights. If today is Friday, it means next Friday.
export function getNextWeekend(today = new Date()) {
  const checkIn = startOfDay(nextFriday(today));
  const checkOut = addDays(checkIn, 2);

  return { checkIn, checkOut, nights: 2 };
}