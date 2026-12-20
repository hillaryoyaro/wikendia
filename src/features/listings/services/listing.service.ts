import "server-only";

import { cache } from "react";
import type { Prisma } from "@prisma/client";

import {
  LISTING_PAGE_SIZE,
  LISTING_SOCIAL_PROOF,
  PET_FRIENDLY_AMENITY,
  listingHref,
  type ListingSort,
} from "@/config/listing.config";
import { prisma } from "@/lib/prisma";
import { utcDayString } from "@/lib/utils/day";
import type { ListingFormInput } from "../schemas/listing.schema";
import type {
  BookedRange,
  DeleteResult,
  HostListingItem,
  ListingDetail,
  ListingEditData,
  ListingFilters,
  ListingGroup,
  ListingQuery,
  ListingSearchResult,
  ListingTileData,
} from "../types";

/* ========================= MAPPING ========================= */

const DAY_MS = 86_400_000;

// The "booked in past month" window moves with the clock, so it is computed per call.
const bookedSince = () => new Date(Date.now() - LISTING_SOCIAL_PROOF.windowDays * DAY_MS);

const tileSelect = () =>
  ({
    id: true,
    title: true,
    imageSrc: true,
    locationValue: true,
    pricePerNight: true,
    listPrice: true,
    ratingAverage: true,
    reviewCount: true,
    _count: { select: { reservations: { where: { createdAt: { gte: bookedSince() } } } } },
  }) satisfies Prisma.ListingSelect;

type TileRow = Prisma.ListingGetPayload<{ select: ReturnType<typeof tileSelect> }>;

const toTile = (listing: TileRow): ListingTileData => ({
  id: listing.id,
  href: listingHref(listing.id),
  title: listing.title,
  image: listing.imageSrc,
  location: listing.locationValue,
  pricePerNight: listing.pricePerNight,
  listPrice: listing.listPrice,
  rating: listing.ratingAverage,
  reviewCount: listing.reviewCount,
  recentBookings: listing._count.reservations,
});

/* ========================= SEARCH ========================= */

// A stay [from, to) clashes with a reservation [start, end) when they overlap.
const notBooked = (from: Date, to: Date): Prisma.ListingWhereInput => ({
  reservations: { none: { startDate: { lt: to }, endDate: { gt: from } } },
});

// Public queries only ever see published listings.
function buildWhere(filters: Omit<ListingFilters, "sort" | "page">): Prisma.ListingWhereInput {
  const and: Prisma.ListingWhereInput[] = [{ isPublished: true }];

  if (filters.location) {
    and.push({
      OR: [
        { locationValue: { contains: filters.location, mode: "insensitive" } },
        { title: { contains: filters.location, mode: "insensitive" } },
      ],
    });
  }
  if (filters.category) and.push({ category: { equals: filters.category, mode: "insensitive" } });
  if (filters.guests) and.push({ guestCount: { gte: filters.guests } });
  if (filters.rooms) and.push({ roomCount: { gte: filters.rooms } });
  if (filters.minPrice != null) and.push({ pricePerNight: { gte: filters.minPrice } });
  if (filters.maxPrice != null) and.push({ pricePerNight: { lte: filters.maxPrice } });
  if (filters.deals) and.push({ listPrice: { not: null } });
  if (filters.pets) and.push({ amenities: { has: PET_FRIENDLY_AMENITY } });
  if (filters.minRating != null) and.push({ ratingAverage: { gte: filters.minRating } });
  if (filters.featured) and.push({ isFeatured: true });
  if (filters.checkIn && filters.checkOut) and.push(notBooked(filters.checkIn, filters.checkOut));

  return { AND: and };
}

// The id is a tiebreaker, so pages never repeat or skip rows.
const ORDER_BY: Record<ListingSort, Prisma.ListingOrderByWithRelationInput[]> = {
  newest: [{ createdAt: "desc" }, { id: "desc" }],
  price_asc: [{ pricePerNight: "asc" }, { id: "asc" }],
  price_desc: [{ pricePerNight: "desc" }, { id: "desc" }],
  // Best-rated first. Listings without reviews go last.
  rating: [
    { ratingAverage: { sort: "desc", nulls: "last" } },
    { reviewCount: "desc" },
    { id: "asc" },
  ],
};

// Featured rows follow the order you set, then the best rated.
const FEATURED_ORDER: Prisma.ListingOrderByWithRelationInput[] = [
  { featuredOrder: "asc" },
  { ratingAverage: { sort: "desc", nulls: "last" } },
  { id: "asc" },
];

// Paged search for /listings.
export async function searchListings(filters: ListingFilters): Promise<ListingSearchResult> {
  const where = buildWhere(filters);

  const [rows, total] = await prisma.$transaction([
    prisma.listing.findMany({
      where,
      orderBy: ORDER_BY[filters.sort],
      skip: (filters.page - 1) * LISTING_PAGE_SIZE,
      take: LISTING_PAGE_SIZE,
      select: tileSelect(),
    }),
    prisma.listing.count({ where }),
  ]);

  return {
    items: rows.map(toTile),
    total,
    page: filters.page,
    pageCount: Math.max(1, Math.ceil(total / LISTING_PAGE_SIZE)),
  };
}

// A plain list for home rows: any filters, any sort, the first `take` results.
export async function getListings(query: ListingQuery = {}, take = 12): Promise<ListingTileData[]> {
  const rows = await prisma.listing.findMany({
    where: buildWhere(query),
    orderBy: query.featured ? FEATURED_ORDER : ORDER_BY[query.sort ?? "newest"],
    take,
    select: tileSelect(),
  });

  return rows.map(toTile);
}

// The busiest locations, each with its best-rated places.
export async function getListingGroupsByLocation(groups = 3, perGroup = 8): Promise<ListingGroup[]> {
  const places = await prisma.listing.groupBy({
    by: ["locationValue"],
    where: { isPublished: true },
    _count: { locationValue: true },
    orderBy: [{ _count: { locationValue: "desc" } }, { locationValue: "asc" }],
    take: groups,
  });

  return Promise.all(
    places.map(async ({ locationValue }) => ({
      location: locationValue,
      items: await getListings({ location: locationValue, sort: "rating" }, perGroup),
    }))
  );
}

/* ========================= DETAIL ========================= */

// cache(): the page and generateMetadata share one query per request.
// Returns drafts too: the page decides who may see them.
export const getListingDetail = cache(async (id: string): Promise<ListingDetail | null> => {
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, image: true, createdAt: true } },
      _count: { select: { reservations: { where: { createdAt: { gte: bookedSince() } } } } },
    },
  });
  if (!listing) return null;

  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    category: listing.category,
    location: listing.locationValue,
    pricePerNight: listing.pricePerNight,
    listPrice: listing.listPrice,
    rating: listing.ratingAverage,
    reviewCount: listing.reviewCount,
    recentBookings: listing._count.reservations,
    guestCount: listing.guestCount,
    roomCount: listing.roomCount,
    bathroomCount: listing.bathroomCount,
    amenities: listing.amenities,
    isPublished: listing.isPublished,
    images: [...new Set([listing.imageSrc, ...listing.imageGallery])],
    host: {
      id: listing.user.id,
      name: listing.user.name,
      image: listing.user.image,
      since: listing.user.createdAt,
    },
  };
});

export async function getBookedRanges(listingId: string): Promise<BookedRange[]> {
  const rows = await prisma.reservation.findMany({
    where: { listingId, endDate: { gt: new Date() } },
    orderBy: { startDate: "asc" },
    select: { startDate: true, endDate: true },
  });

  return rows.map((row) => ({ from: utcDayString(row.startDate), to: utcDayString(row.endDate) }));
}

/* ========================= HOSTING ========================= */

export async function getHostListings(userId: string): Promise<HostListingItem[]> {
  const rows = await prisma.listing.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: {
      ...tileSelect(),
      category: true,
      createdAt: true,
      isPublished: true,
      // Hosts see all bookings, so this replaces the past-month count from tileSelect.
      _count: { select: { reservations: true } },
    },
  });

  return rows.map((row) => ({
    ...toTile(row),
    recentBookings: undefined, // `_count` above is the total, not the past month
    category: row.category,
    createdAt: row.createdAt,
    isPublished: row.isPublished,
    reservationCount: row._count.reservations,
  }));
}

// Ownership is part of the query: someone else's id simply returns null.
export async function getListingForEdit(id: string, userId: string): Promise<ListingEditData | null> {
  return prisma.listing.findFirst({
    where: { id, userId },
    select: {
      id: true,
      title: true,
      description: true,
      category: true,
      locationValue: true,
      pricePerNight: true,
      listPrice: true,
      guestCount: true,
      roomCount: true,
      bathroomCount: true,
      imageSrc: true,
      imageGallery: true,
      amenities: true,
      isPublished: true,
    },
  });
}

export async function createListing(userId: string, input: ListingFormInput) {
  return prisma.listing.create({ data: { ...input, userId }, select: { id: true } });
}

export async function updateListing(id: string, userId: string, input: ListingFormInput) {
  const { count } = await prisma.listing.updateMany({ where: { id, userId }, data: input });
  return count === 1;
}

// Deleting cascades to reservations, so refuse while guests have upcoming stays.
export async function deleteListing(id: string, userId: string): Promise<DeleteResult> {
  const listing = await prisma.listing.findFirst({
    where: { id, userId },
    select: {
      _count: { select: { reservations: { where: { endDate: { gt: new Date() } } } } },
    },
  });

  if (!listing) return "not_found";
  if (listing._count.reservations > 0) return "has_upcoming";

  await prisma.listing.deleteMany({ where: { id, userId } });
  return "deleted";
}