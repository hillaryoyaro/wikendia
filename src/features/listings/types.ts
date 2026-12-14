import type { LISTING_FORM_KEYS, ListingSort } from "@/config/listing.config";

export type { ListingSort };

/* ========================= TILES AND SEARCH ========================= */

// What a listing tile needs. The service maps database rows into this shape,
// so components never depend on Prisma field names.
export type ListingTileData = {
  id: string;
  href: string;
  title: string;
  image: string;
  location: string;
  pricePerNight: number;
  rating?: number | null; // not in the schema yet: shown only when present
};

export type ListingFilters = {
  location?: string;
  checkIn?: Date; // UTC midnight
  checkOut?: Date;
  guests?: number;
  rooms?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort: ListingSort;
  page: number;
};

export type ListingSearchResult = {
  items: ListingTileData[];
  total: number;
  page: number;
  pageCount: number;
};

/* ========================= DETAIL ========================= */

export type ListingDetail = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  pricePerNight: number;
  guestCount: number;
  roomCount: number;
  bathroomCount: number;
  images: string[];
  host: { id: string; name: string | null; image: string | null; since: Date };
};

// Booked nights as [from, to): the check-out day itself is free for a new check-in.
export type BookedRange = { from: string; to: string };

/* ========================= HOSTING ========================= */

export type HostListingItem = ListingTileData & {
  category: string;
  createdAt: Date;
  reservationCount: number;
};

export type ListingEditData = {
  id: string;
  title: string;
  description: string;
  category: string;
  locationValue: string;
  pricePerNight: number;
  guestCount: number;
  roomCount: number;
  bathroomCount: number;
  imageSrc: string;
  imageGallery: string[];
};

/* ========================= FORM ========================= */

export type ListingFormKey = (typeof LISTING_FORM_KEYS)[number];
export type ListingFormValues = Record<ListingFormKey, string>;

export type ListingActionState = {
  success: boolean;
  errors: Partial<Record<ListingFormKey, string[]>>;
  message?: string;
  values?: ListingFormValues; // echoed back so a failed submit doesn't wipe the form
};

export type DeleteResult = "deleted" | "not_found" | "has_upcoming";