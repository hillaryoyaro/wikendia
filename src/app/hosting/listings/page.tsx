import Link from "next/link";

import { HostListingCard } from "@/features/listings/components/host-listing-card";
import { getHostListings } from "@/features/listings/services/listing.service";
import { requireUser } from "@/lib/auth/session";

export default async function HostListingsPage() {
  const user = await requireUser();
  const listings = await getHostListings(user.id);

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-ink-900">Your listings</h1>
        <Link
          href="/hosting/listings/create"
          className="rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
        >
          Create listing
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-ink-200 px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink-900">Start hosting</p>
          <p className="mt-1 text-sm text-ink-600">Create your first listing and it appears on Wikendia.</p>
          <Link
            href="/hosting/listings/create"
            className="mt-5 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
          >
            Create your first listing
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {listings.map((item) => (
            <HostListingCard key={item.id} item={item} />
          ))}
        </ul>
      )}
    </>
  );
}