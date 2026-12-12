import { MAX_INFANTS } from "@/features/reservations/domain/booking-rules";

import type { GuestKey, GuestToggleKey } from "./search-types";

// Limits for every counted field.
export const GUEST_LIMITS: Record<GuestKey, { min: number; max: number }> = {
  adults: { min: 1, max: 20 },
  children: { min: 0, max: 20 },
  infants: { min: 0, max: MAX_INFANTS },
  rooms: { min: 1, max: 10 },
};

// The counters shown in the panel, in order.
export const GUEST_ROWS: { key: GuestKey; title: string; subtitle?: string }[] = [
  { key: "adults", title: "Adults", subtitle: "Ages 13 or above" },
  { key: "children", title: "Children", subtitle: "Ages 2 to 12" },
  { key: "infants", title: "Infants", subtitle: "Under 2" },
  { key: "rooms", title: "Rooms" },
];

// The switches shown under the counters, in order.
export const GUEST_TOGGLES: { key: GuestToggleKey; title: string }[] = [
  { key: "holiday", title: "Traveling for holiday?" },
  { key: "pets", title: "Traveling with pets?" },
];