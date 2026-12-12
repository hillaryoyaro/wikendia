import type { GuestState, SearchPanelId } from "./search-types";

export const SEARCH_ROUTE = "/listings";

export const DEFAULT_GUESTS: GuestState = {
  adults: 2,
  children: 0,
  infants: 0,
  rooms: 1,
  work: false,
  pets: false,
};

export const searchPanelId = (panel: SearchPanelId) => `search-panel-${panel}`;