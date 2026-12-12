export type SearchPanelId = "where" | "when" | "who";
export type ActiveSearchPanel = SearchPanelId | null;

// Counted fields in the guests panel.
export type GuestKey = "adults" | "children" | "infants" | "rooms";
// On/off fields in the guests panel.
export type GuestToggleKey = "work" | "pets";

export type GuestState = Record<GuestKey, number> & Record<GuestToggleKey, boolean>;

// The URL query the home page and /listings share.
export type SearchQuery = Partial<
  Record<
    | "location"
    | "guests"
    | "adults"
    | "children"
    | "infants"
    | "rooms"
    | "pets"
    | "work"
    | "checkIn"
    | "checkOut",
    string
  >
>;

export interface SearchBarProps {
  initial?: SearchQuery;
}

// Props every field (where, when, who) receives.
export interface PanelControl {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}