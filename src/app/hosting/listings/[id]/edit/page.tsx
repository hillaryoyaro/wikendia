import { notFound } from "next/navigation";

import { updateListingAction } from "@/features/listings/actions/update-listing";
import { ListingForm } from "@/features/listings/components/listing-form";
import { getListingForEdit } from "@/features/listings/services/listing.service";
import { toFormValues } from "@/features/listings/utils/listing-form";
import { requireUser } from "@/lib/auth/session";

export default async function EditListingPage({ params }: { params: Promise<{ id: string }> }) {
  const [{ id }, user] = await Promise.all([params, requireUser()]);

  const listing = await getListingForEdit(id, user.id);
  if (!listing) notFound(); // also covers someone else's listing

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold text-ink-900">Edit listing</h1>
      <p className="mb-8 mt-1 text-sm text-ink-600">{listing.title}</p>

      <ListingForm
        action={updateListingAction.bind(null, listing.id)}
        initialValues={toFormValues(listing)}
        submitLabel="Save changes"
        pendingLabel="Saving..."
      />
    </div>
  );
}