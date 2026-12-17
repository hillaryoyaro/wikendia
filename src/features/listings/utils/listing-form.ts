import { LISTING_FORM_KEYS } from "@/config/listing.config";
import { readForm } from "@/lib/utils/form";
import { listingFormSchema } from "../schemas/listing.schema";
import type { ListingEditData, ListingFormValues } from "../types";

export function parseListingForm(formData: FormData) {
  const values: ListingFormValues = {
    ...readForm(formData, LISTING_FORM_KEYS),
    // Several checkboxes share one name, so read them all (readForm keeps only the first).
    amenities: formData.getAll("amenities").map(String).join(","),
  };

  const parsed = listingFormSchema.safeParse(values);

  return parsed.success
    ? { values, data: parsed.data, errors: null }
    : { values, data: null, errors: parsed.error.flatten().fieldErrors };
}

// Database row -> the strings the form inputs expect.
export const toFormValues = (listing: ListingEditData): ListingFormValues => ({
  title: listing.title,
  description: listing.description,
  category: listing.category.toLowerCase(),
  locationValue: listing.locationValue,
  pricePerNight: String(listing.pricePerNight),
  listPrice: listing.listPrice != null ? String(listing.listPrice) : "",
  guestCount: String(listing.guestCount),
  roomCount: String(listing.roomCount),
  bathroomCount: String(listing.bathroomCount),
  imageSrc: listing.imageSrc,
  imageGallery: listing.imageGallery.join("\n"),
  amenities: listing.amenities.join(","),
  isPublished: listing.isPublished ? "true" : "",
});