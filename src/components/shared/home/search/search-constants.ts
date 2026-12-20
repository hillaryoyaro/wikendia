import type { SearchPanelId } from "./search-types";

export const SEARCH_ROUTE = "/listings";

// Prefix of the guest fields' DOM ids (used to focus a child's empty age dropdown).
export const GUEST_FIELDS_ID = "search-guests";

export const searchPanelId = (panel: SearchPanelId) => `search-panel-${panel}`;