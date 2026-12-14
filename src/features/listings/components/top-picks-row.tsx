import { format } from "date-fns";

import { getNextWeekend } from "@/lib/utils/weekend";
import { getListingsAvailableBetween } from "../services/listing.service";
import { ListingRow } from "./listing-row";

export async function TopPicksRow() {
  const { checkIn, checkOut, nights } = getNextWeekend();

  let items;
  try {
    items = await getListingsAvailableBetween({ from: checkIn, to: checkOut });
  } catch (error) {
    console.error("[home] top picks failed:", error);
    return null; // the rest of the page still renders
  }

  if (items.length === 0) return null; // no empty sections, as on Airbnb

  // The chevron opens /listings with the same weekend already selected.
  const params = new URLSearchParams({
    checkIn: format(checkIn, "yyyy-MM-dd"),
    checkOut: format(checkOut, "yyyy-MM-dd"),
  });

  return (
    <ListingRow
      title="Top picks next weekend"
      href={`/listings?${params.toString()}`}
      items={items}
      nights={nights}
    />
  );
}