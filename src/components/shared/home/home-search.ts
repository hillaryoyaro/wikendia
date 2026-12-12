import { getDateLabel, getGuestLabel, parseSearchQuery } from "./search/search-params";
import type { SearchQuery } from "./search/search-types";

export type HomeSearchParams = SearchQuery;

export function summarizeSearch(search: HomeSearchParams) {
  const { location, range, guests } = parseSearchQuery(search);

  return {
    where: location || "Anywhere",
    when: getDateLabel(range, "Any week"),
    who: getGuestLabel(guests),
  };
}