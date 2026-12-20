import type { LISTING_FORM_KEYS, ListingSort } from "@/config/listing.config";

export type { ListingSort };

/* ========================= TILES AND SEARCH ========================= */

// What a listing card needs. The service maps database rows into this shape,
// so components never depend on Prisma field names.
export type ListingTileData = {
  id: string;
  href: string;
  title: string;
  image: string;
  location: string;
  pricePerNight: number;
  listPrice?: number | null; // price before the discount
  rating?: number | null; // average out of 5, null = no reviews yet
  reviewCount?: number;
  recentBookings?: number; // reservations made in the past month
};

export type ListingFilters = {
  location?: string;
  checkIn?: Date; // UTC midnight
  checkOut?: Date;
  guests?: number; // capacity total: adults plus children aged 2 and over
  rooms?: number;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  deals?: boolean; // only listings with a discount
  pets?: boolean; // only places that allow pets
  minRating?: number; // average rating at or above
  featured?: boolean; // only featured listings (set by home rows, not by the URL)
  sort: ListingSort;
  page: number;
};

// What a home row or group asks for: any filters, any sort, no paging.
export type ListingQuery = Omit<ListingFilters, "sort" | "page"> & { sort?: ListingSort };

export type ListingGroup = { location: string; items: ListingTileData[] };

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
  listPrice: number | null;
  rating: number | null;
  reviewCount: number;
  recentBookings: number;
  guestCount: number;
  roomCount: number;
  bathroomCount: number;
  amenities: string[];
  isPublished: boolean;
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
  isPublished: boolean;
};

export type ListingEditData = {
  id: string;
  title: string;
  description: string;
  category: string;
  locationValue: string;
  pricePerNight: number;
  listPrice: number | null;
  guestCount: number;
  roomCount: number;
  bathroomCount: number;
  imageSrc: string;
  imageGallery: string[];
  amenities: string[];
  isPublished: boolean;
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