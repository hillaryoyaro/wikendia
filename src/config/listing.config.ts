import {
  Building2,
  Gem,
  Mountain,
  Tent,
  TreePine,
  Wallet,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const listingHref = (id: string) => `/listings/${id}`;

// Values must match what is stored in Listing.category (lowercase).
export const LISTING_CATEGORIES: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "beachfront", label: "Beachfront", icon: Waves },
  { id: "city", label: "City", icon: Building2 },
  { id: "countryside", label: "Countryside", icon: TreePine },
  { id: "safari", label: "Safari", icon: Tent },
  { id: "mountain", label: "Mountain", icon: Mountain },
  { id: "luxury", label: "Luxury", icon: Gem },
  { id: "budget", label: "Budget", icon: Wallet },
];

export const LISTING_CATEGORY_IDS = LISTING_CATEGORIES.map(({ id }) => id);

export const getCategoryLabel = (id: string) =>
  LISTING_CATEGORIES.find((category) => category.id === id.toLowerCase())?.label ?? id;

export const LISTING_SORT_IDS = ["newest", "price_asc", "price_desc"] as const;
export type ListingSort = (typeof LISTING_SORT_IDS)[number];

export const LISTING_SORT_LABELS: Record<ListingSort, string> = {
  newest: "Newest",
  price_asc: "Price: low to high",
  price_desc: "Price: high to low",
};

export const LISTING_LIMITS = {
  title: { min: 5, max: 100 },
  description: { min: 20, max: 5000 },
  price: { min: 1, max: 1_000_000 },
  guests: { min: 1, max: 20 },
  rooms: { min: 1, max: 20 },
  bathrooms: { min: 1, max: 20 },
  gallery: { max: 10 },
} as const;

export const LISTING_PAGE_SIZE = 12;
export const MAX_STAY_NIGHTS = 30; // move to booking-rules.ts if you prefer one home for it

export const LISTING_FORM_KEYS = [
  "title",
  "description",
  "category",
  "locationValue",
  "pricePerNight",
  "guestCount",
  "roomCount",
  "bathroomCount",
  "imageSrc",
  "imageGallery",
] as const;