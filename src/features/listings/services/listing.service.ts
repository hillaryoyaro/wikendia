import "server-only";

import { cache } from "react";
import type { Prisma } from "@prisma/client";

import { LISTING_PAGE_SIZE, listingHref, type ListingSort } from "@/config/listing.config";
import { prisma } from "@/lib/prisma";
import { localDayToUtc, utcDayString } from "@/lib/utils/day";
import type { ListingFormInput } from "../schemas/listing.schema";
import type {
  BookedRange,
  DeleteResult,
  HostListingItem,
  ListingDetail,
  ListingEditData,
  ListingFilters,
  ListingSearchResult,
  ListingTileData,
} from "../types";

/* ========================= MAPPING ========================= */

const TILE_SELECT = {
  id: true,
  title: true,
  imageSrc: true,
  locationValue: true,
  pricePerNight: true,
} satisfies Prisma.ListingSelect;

type TileRow = Prisma.ListingGetPayload<{ select: typeof TILE_SELECT }>;

const toTile = (listing: TileRow): ListingTileData => ({
  id: listing.id,
  href: listingHref(listing.id),
  title: listing.title,
  image: listing.imageSrc,
  location: listing.locationValue,
  pricePerNight: listing.pricePerNight,
});

/* ========================= SEARCH ========================= */

// A stay [from, to) clashes with a reservation [start, end) when they overlap.
const notBooked = (from: Date, to: Date): Prisma.ListingWhereInput => ({
  reservations: { none: { startDate: { lt: to }, endDate: { gt: from } } },
});

function buildWhere(filters: ListingFilters): Prisma.ListingWhereInput {
  const and: Prisma.ListingWhereInput[] = [];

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
  if (filters.checkIn && filters.checkOut) and.push(notBooked(filters.checkIn, filters.checkOut));

  return and.length ? { AND: and } : {};
}

// The id is a tiebreaker, so pages never repeat or skip rows.
const ORDER_BY: Record<ListingSort, Prisma.ListingOrderByWithRelationInput[]> = {
  newest: [{ createdAt: "desc" }, { id: "desc" }],
  price_asc: [{ pricePerNight: "asc" }, { id: "asc" }],
  price_desc: [{ pricePerNight: "desc" }, { id: "desc" }],
};

export async function searchListings(filters: ListingFilters): Promise<ListingSearchResult> {
  const where = buildWhere(filters);

  const [rows, total] = await prisma.$transaction([
    prisma.listing.findMany({
      where,
      orderBy: ORDER_BY[filters.sort],
      skip: (filters.page - 1) * LISTING_PAGE_SIZE,
      take: LISTING_PAGE_SIZE,
      select: TILE_SELECT,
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

// Used by the home page row. Takes local Dates and compares them as UTC days.
export async function getListingsAvailableBetween({
  from,
  to,
  take = 12,
}: {
  from: Date;
  to: Date;
  take?: number;
}): Promise<ListingTileData[]> {
  const rows = await prisma.listing.findMany({
    where: notBooked(localDayToUtc(from), localDayToUtc(to)),
    orderBy: ORDER_BY.newest,
    take,
    select: TILE_SELECT,
  });

  return rows.map(toTile);
}

/* ========================= DETAIL ========================= */

// cache(): the page and generateMetadata share one query per request.
export const getListingDetail = cache(async (id: string): Promise<ListingDetail | null> => {
  const listing = await prisma.listing.findUnique({
    where: { id },
    include: { user: { select: { id: true, name: true, image: true, createdAt: true } } },
  });
  if (!listing) return null;

  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    category: listing.category,
    location: listing.locationValue,
    pricePerNight: listing.pricePerNight,
    guestCount: listing.guestCount,
    roomCount: listing.roomCount,
    bathroomCount: listing.bathroomCount,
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
      ...TILE_SELECT,
      category: true,
      createdAt: true,
      _count: { select: { reservations: true } },
    },
  });

  return rows.map((row) => ({
    ...toTile(row),
    category: row.category,
    createdAt: row.createdAt,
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
      guestCount: true,
      roomCount: true,
      bathroomCount: true,
      imageSrc: true,
      imageGallery: true,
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