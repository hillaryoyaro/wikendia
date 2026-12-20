import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PET_FRIENDLY_AMENITY } from "@/config/listing.config";
import { ListingBookingCard } from "@/features/listings/components/listing-booking-card";
import { ListingGallery } from "@/features/listings/components/listing-gallery";
import { ListingInfo } from "@/features/listings/components/listing-info";
import { getBookedRanges, getListingDetail } from "@/features/listings/services/listing.service";
import { getCurrentUser } from "@/lib/auth/session";
import { flattenParams, type SearchParamsInput } from "@/lib/utils/url";
import { RatingLine } from "@/features/listings/components/rating-line";

type ListingPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParamsInput>;
};

export async function generateMetadata({ params }: Pick<ListingPageProps, "params">): Promise<Metadata> {
  const { id } = await params;
  const listing = await getListingDetail(id);

  // Drafts never leak a title into the page head.
  if (!listing || !listing.isPublished) return { title: "Place not found", robots: { index: false } };

  return {
    title: `${listing.title} · ${listing.location}`,
    description: listing.description.slice(0, 160),
    openGraph: { images: listing.images.slice(0, 1) },
  };
}

export default async function ListingPage({ params, searchParams }: ListingPageProps) {
  const [{ id }, rawQuery] = await Promise.all([params, searchParams]);

  const listing = await getListingDetail(id);
  if (!listing) notFound();

  const [user, bookedRanges] = await Promise.all([getCurrentUser(), getBookedRanges(id)]);
  const isOwner = user?.id === listing.host.id;

  if (!listing.isPublished && !isOwner) notFound();

  const query = flattenParams(rawQuery);
  const hasReviews = listing.rating != null && listing.reviewCount > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {!listing.isPublished && (
        <p className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          This listing is a draft. Only you can see it.
        </p>
      )}

      <h1 className="text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">{listing.title}</h1>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-600">
        {hasReviews && <RatingLine rating={listing.rating!} count={listing.reviewCount} size="md" />}
        <span>{listing.location}</span>
      </div>

      <div className="mt-4">
        <ListingGallery images={listing.images} title={listing.title} />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <ListingInfo listing={listing} />

        <aside className="lg:sticky lg:top-28 lg:self-start">
          {isOwner ? (
            <div className="rounded-2xl border border-ink-200 bg-surface p-5">
              <p className="font-semibold text-ink-900">This is your listing</p>
              <p className="mt-1 text-sm text-ink-600">Guests see a booking card here.</p>
              <Link
                href={`/hosting/listings/${listing.id}/edit`}
                className="mt-4 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Edit listing
              </Link>
            </div>
          ) : (
            <ListingBookingCard
              listingId={listing.id}
              pricePerNight={listing.pricePerNight}
              listPrice={listing.listPrice}
              maxGuests={listing.guestCount}
              petsAllowed={listing.amenities.includes(PET_FRIENDLY_AMENITY)}
              bookedRanges={bookedRanges}
              initial={{
                checkIn: query.checkIn,
                checkOut: query.checkOut,
                adults: query.adults,
                ages: query.ages,
                pets: query.pets,
              }}
            />
          )}
        </aside>
      </div>
    </div>
  );
}