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

// Values stored in Listing.amenities.
export const LISTING_AMENITIES: { id: string; label: string }[] = [
  { id: "wifi", label: "Wifi" },
  { id: "kitchen", label: "Kitchen" },
  { id: "air_conditioning", label: "Air conditioning" },
  { id: "pool", label: "Pool" },
  { id: "parking", label: "Free parking" },
  { id: "washer", label: "Washer" },
  { id: "tv", label: "TV" },
  { id: "workspace", label: "Dedicated workspace" },
  { id: "breakfast", label: "Breakfast included" },
  { id: "gym", label: "Gym" },
  { id: "beach_access", label: "Beach access" },
  { id: "pets_allowed", label: "Pets allowed" },
];

export const LISTING_AMENITY_IDS = LISTING_AMENITIES.map(({ id }) => id);

export const getAmenityLabel = (id: string) =>
  LISTING_AMENITIES.find((amenity) => amenity.id === id)?.label ?? id;

// The amenity that marks a place as pet friendly. The "pets" search toggle filters on it,
// and the booking action refuses pets everywhere else.
export const PET_FRIENDLY_AMENITY = "pets_allowed";

export const LISTING_SORT_IDS = ["newest", "price_asc", "price_desc", "rating"] as const;
export type ListingSort = (typeof LISTING_SORT_IDS)[number];

export const LISTING_SORT_LABELS: Record<ListingSort, string> = {
  newest: "Newest",
  price_asc: "Price: low to high",
  price_desc: "Price: high to low",
  rating: "Top rated",
};

// "4 stars & up" style filter, best first.
export const LISTING_RATING_OPTIONS = [4.5, 4, 3] as const;

// The "N booked in past month" line: counted from real reservations, shown from minBookings up.
export const LISTING_SOCIAL_PROOF = { windowDays: 30, minBookings: 3 } as const;

export const LISTING_LIMITS = {
  title: { min: 5, max: 100 },
  description: { min: 20, max: 5000 },
  price: { min: 1, max: 1_000_000 },
  guests: { min: 1, max: 20 },
  rooms: { min: 1, max: 20 },
  bathrooms: { min: 1, max: 20 },
  gallery: { max: 10 },
  amenities: { max: 20 },
} as const;

export const LISTING_PAGE_SIZE = 12;

export const LISTING_FORM_KEYS = [
  "title",
  "description",
  "category",
  "locationValue",
  "pricePerNight",
  "listPrice",
  "guestCount",
  "roomCount",
  "bathroomCount",
  "imageSrc",
  "imageGallery",
  "amenities",
  "isPublished",
] as const;