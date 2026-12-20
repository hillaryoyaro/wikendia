import { z } from "zod";

import {
  LISTING_AMENITY_IDS,
  LISTING_CATEGORY_IDS,
  LISTING_LIMITS as L,
  LISTING_SORT_IDS,
} from "@/config/listing.config";
import { parseDayString } from "@/lib/utils/day";
import type { ListingFilters } from "../types";

/* ========================= FORM ========================= */

const text = (label: string, { min, max }: { min: number; max: number }) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} can't exceed ${max} characters.`);

const whole = (label: string, { min, max }: { min: number; max: number }) =>
  z.coerce
    .number()
    .int(`${label} must be a whole number.`)
    .min(min, `${label} must be at least ${min}.`)
    .max(max, `${label} can't exceed ${max}.`);

// Empty means "not set" (null). Anything else must be a whole number in range.
const optionalWhole = (label: string, { min, max }: { min: number; max: number }) =>
  z
    .string()
    .trim()
    .regex(/^\d*$/, `${label} must be a whole number.`)
    .transform((value) => (value === "" ? null : Number(value)))
    .pipe(
      z
        .number()
        .int()
        .min(min, `${label} must be at least ${min}.`)
        .max(max, `${label} can't exceed ${max}.`)
        .nullable()
    );

// Only http(s) links, so nothing like javascript: can be stored.
const imageUrl = z
  .string()
  .trim()
  .url("Enter a valid image link.")
  .refine((value) => /^https?:\/\//i.test(value), "Image links must start with http:// or https://.");

// One link per line (commas also work).
const gallery = z
  .string()
  .transform((value) => value.split(/[\n,]+/).map((line) => line.trim()).filter(Boolean))
  .pipe(z.array(imageUrl).max(L.gallery.max, `Add at most ${L.gallery.max} gallery photos.`));

// Comma-separated ids from the checkbox group. Unknown ids are rejected, duplicates removed.
const amenities = z
  .string()
  .transform((value) => [...new Set(value.split(",").map((id) => id.trim()).filter(Boolean))])
  .pipe(
    z
      .array(z.string())
      .max(L.amenities.max, `Choose at most ${L.amenities.max} amenities.`)
      .refine(
        (ids) => ids.every((id) => LISTING_AMENITY_IDS.includes(id)),
        "Choose amenities from the list."
      )
  );

// A checkbox sends "true" when ticked and nothing when not.
const checkbox = z.string().transform((value) => value === "true" || value === "on");

// Ratings and review counts are deliberately NOT here: hosts can't set their own reviews.
export const listingFormSchema = z
  .object({
    title: text("Title", L.title),
    description: text("Description", L.description),
    category: z
      .string()
      .trim()
      .toLowerCase()
      .refine((value) => LISTING_CATEGORY_IDS.includes(value), "Choose a category."),
    locationValue: text("Location", { min: 2, max: 100 }),
    pricePerNight: whole("Price", L.price),
    listPrice: optionalWhole("Original price", L.price),
    guestCount: whole("Guests", L.guests),
    roomCount: whole("Rooms", L.rooms),
    bathroomCount: whole("Bathrooms", L.bathrooms),
    imageSrc: imageUrl,
    imageGallery: gallery,
    amenities,
    isPublished: checkbox,
  })
  // A "was" price is only a discount if it is higher than the real price.
  .refine(({ listPrice, pricePerNight }) => listPrice == null || listPrice > pricePerNight, {
    path: ["listPrice"],
    message: "The original price must be higher than the nightly price.",
  });

export type ListingFormInput = z.infer<typeof listingFormSchema>;

/* ========================= FILTERS (from the URL) ========================= */

// Forgiving on purpose: a bad value in the URL is ignored, never an error page.
const optionalInt = (min: number, max: number) =>
  z.coerce.number().int().min(min).max(max).optional().catch(undefined);

const day = z.string().optional().transform((value) => parseDayString(value));

const flag = z
  .string()
  .optional()
  .transform((value) => value === "1" || value === "true");

const filtersSchema = z.object({
  location: z.string().trim().max(100).optional().catch(undefined),
  checkIn: day,
  checkOut: day,
  guests: optionalInt(1, 50),
  rooms: optionalInt(1, 20),
  category: z.string().trim().toLowerCase().max(40).optional().catch(undefined),
  minPrice: optionalInt(0, 10_000_000),
  maxPrice: optionalInt(0, 10_000_000),
  deals: flag,
  pets: flag,
  minRating: z.coerce.number().min(1).max(5).optional().catch(undefined),
  sort: z.enum(LISTING_SORT_IDS).catch("newest"),
  page: z.coerce.number().int().min(1).max(500).catch(1),
});

export function parseListingFilters(query: Record<string, string | undefined>): ListingFilters {
  const parsed = filtersSchema.parse(query);

  // A stay needs both dates and at least one night.
  const datesOk = !!parsed.checkIn && !!parsed.checkOut && parsed.checkOut > parsed.checkIn;

  // Swap an inverted price range instead of returning nothing.
  const inverted =
    parsed.minPrice != null && parsed.maxPrice != null && parsed.minPrice > parsed.maxPrice;

  return {
    location: parsed.location || undefined,
    checkIn: datesOk ? parsed.checkIn : undefined,
    checkOut: datesOk ? parsed.checkOut : undefined,
    guests: parsed.guests,
    rooms: parsed.rooms,
    category: parsed.category || undefined,
    minPrice: inverted ? parsed.maxPrice : parsed.minPrice,
    maxPrice: inverted ? parsed.minPrice : parsed.maxPrice,
    deals: parsed.deals || undefined,
    pets: parsed.pets || undefined,
    minRating: parsed.minRating,
    sort: parsed.sort,
    page: parsed.page,
  };
}