import { createListingAction } from "@/features/listings/actions/create-listing";
import { ListingForm } from "@/features/listings/components/listing-form";

export default function CreateListingPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-semibold text-ink-900">Create a listing</h1>
      <p className="mb-8 mt-1 text-sm text-ink-600">Tell guests about your place.</p>

      <ListingForm
        action={createListingAction}
        initialValues={{ isPublished: "true" }}
        submitLabel="Save listing"
        pendingLabel="Saving..."
      />
    </div>
  );
}