
import type { GuestState, SearchPanelId } from "./search-types";

export const SEARCH_ROUTE = "/listings";

export const DEFAULT_GUESTS: GuestState = {
  adults: 1,
  children: 0,
  infants: 0,
  rooms: 1,
  holiday: false,
  pets: false,
};

export const searchPanelId = (panel: SearchPanelId) =>
  `search-panel-${panel}`;
