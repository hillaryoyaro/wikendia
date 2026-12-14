"use client";

import { useActionState } from "react";

import { FormField } from "@/components/shared/common/form-field";
import { SubmitButton } from "@/components/shared/common/submit-button";
import { LISTING_CATEGORIES, LISTING_LIMITS as L } from "@/config/listing.config";
import type { ListingActionState, ListingFormKey, ListingFormValues } from "../types";

type ListingFormProps = {
  action: (state: ListingActionState, formData: FormData) => Promise<ListingActionState>;
  initialValues?: Partial<ListingFormValues>;
  submitLabel: string;
  pendingLabel: string;
};

const FIRST_STATE: ListingActionState = { success: false, errors: {} };

const CATEGORY_OPTIONS = [
  { value: "", label: "Choose a category" },
  ...LISTING_CATEGORIES.map(({ id, label }) => ({ value: id, label })),
];

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <fieldset className="space-y-4">
    <legend className="mb-3 text-lg font-semibold text-ink-900">{title}</legend>
    {children}
  </fieldset>
);

export function ListingForm({ action, initialValues, submitLabel, pendingLabel }: ListingFormProps) {
  const [state, formAction] = useActionState(action, FIRST_STATE);

  // Props every field needs: the submitted value wins, then the saved one.
  const field = (key: ListingFormKey) => ({
    id: `listing-${key}`,
    name: key,
    defaultValue: state.values?.[key] ?? initialValues?.[key] ?? "",
    errors: state.errors[key],
  });

  return (
    <form action={formAction} className="space-y-8">
      <Section title="The basics">
        <FormField {...field("title")} label="Title" placeholder="Sunny villa steps from the beach" />
        <FormField {...field("category")} label="Category" as="select" options={CATEGORY_OPTIONS} />
        <FormField
          {...field("locationValue")}
          label="Location"
          placeholder="Diani Beach, Kwale"
          hint="Town or area guests will search for."
        />
        <FormField {...field("description")} label="Description" as="textarea" rows={6} />
      </Section>

      <Section title="Price and capacity">
        <FormField
          {...field("pricePerNight")}
          label="Price per night (KES)"
          type="number"
          min={L.price.min}
          max={L.price.max}
        />
        <div className="grid grid-cols-3 gap-3">
          <FormField {...field("guestCount")} label="Guests" type="number" min={L.guests.min} max={L.guests.max} />
          <FormField {...field("roomCount")} label="Rooms" type="number" min={L.rooms.min} max={L.rooms.max} />
          <FormField
            {...field("bathroomCount")}
            label="Bathrooms"
            type="number"
            min={L.bathrooms.min}
            max={L.bathrooms.max}
          />
        </div>
      </Section>

      <Section title="Photos">
        <FormField
          {...field("imageSrc")}
          label="Cover photo link"
          type="url"
          placeholder="https://..."
        />
        <FormField
          {...field("imageGallery")}
          label="More photos"
          as="textarea"
          rows={4}
          required={false}
          hint={`One link per line, up to ${L.gallery.max}. Uploading files comes next.`}
        />
      </Section>

      {state.message && (
        <p role="alert" className="rounded-xl bg-red-50 px-3 py-2.5 text-sm text-red-600">
          {state.message}
        </p>
      )}

      <SubmitButton pendingLabel={pendingLabel}>{submitLabel}</SubmitButton>
    </form>
  );
}