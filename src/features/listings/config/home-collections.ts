import { format } from "date-fns";

import { localDayToUtc } from "@/lib/utils/day";
import { appendQuery } from "@/lib/utils/url";
import { getNextWeekend } from "@/lib/utils/weekend";
import { ListingQuery } from "../types";


export type HomeCollection = {
  id: string;
  title: string;
  variant: "deal" | "tile";
  // Called per request, so date-based sections are always current.
  resolve: () => { query: ListingQuery; href: string; nights?: number };
};

// Home page rows, in order.
export const HOME_COLLECTIONS: HomeCollection[] = [
  {
    id: "wikendia",
    title: "Wikendian's top picks",
    variant: "deal",
    resolve: () => ({
      query: { sort: "rating" },
      href: appendQuery("/listings", { sort: "rating" }),
    }),
  },
  {
    // Hidden until at least one listing has isFeatured = true.
    id: "featured",
    title: "Featured stays",
    variant: "deal",
    resolve: () => ({ query: { featured: true }, href: "/listings" }),
  },
  {
    id: "deals",
    title: "Deals on stays",
    variant: "deal",
    resolve: () => ({
      query: { deals: true, sort: "price_asc" },
      href: appendQuery("/listings", { deals: "1", sort: "price_asc" }),
    }),
  },
  {
    id: "weekend",
    title: "Top picks next weekend",
    variant: "tile",
    resolve: () => {
      const { checkIn, checkOut, nights } = getNextWeekend();

      return {
        query: { checkIn: localDayToUtc(checkIn), checkOut: localDayToUtc(checkOut) },
        href: appendQuery("/listings", {
          checkIn: format(checkIn, "yyyy-MM-dd"),
          checkOut: format(checkOut, "yyyy-MM-dd"),
        }),
        nights,
      };
    },
  },
];

// "Stays in {city}" grids shown below the rows.
export const HOME_LOCATION_GROUPS = { groups: 3, perGroup: 8 };