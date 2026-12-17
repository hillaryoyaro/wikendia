// The shape of one record in the demo seed. Not an app type: the seed script
// turns each record into a Listing row, and the UI never sees this shape.
export type DemoProperty = {
  id: string;
  title: string;
  image: string;
  city: string;
  pricePerNight: number;
  listPrice?: number; // price before the discount; omit for no discount
  hostName: string;
  rating: number; // average out of 5
  reviewCount?: number; // number of reviews behind `rating`
  maxGuests: number;
  amenities?: string[]; // ids from LISTING_AMENITIES
  featured?: boolean; // shown in the "Featured stays" row
  availableDates: string[];
};