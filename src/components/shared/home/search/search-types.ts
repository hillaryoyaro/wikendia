
import { GuestState } from "../guests/guest-state";

export type { GuestState };

export type SearchPanelId = "where" | "when" | "who";
export type ActiveSearchPanel = SearchPanelId | null;

// The URL query the home page and /listings share.
export type SearchQuery = Partial<
  Record<
    | "location"
    | "guests"
    | "adults"
    | "ages"
    | "rooms"
    | "pets"
    | "holiday"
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