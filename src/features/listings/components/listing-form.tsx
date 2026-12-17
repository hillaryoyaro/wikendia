"use client";

import { useActionState } from "react";

import { FormField } from "@/components/shared/common/form-field";
import { SubmitButton } from "@/components/shared/common/submit-button";
import {
  LISTING_AMENITIES,
  LISTING_CATEGORIES,
  LISTING_LIMITS as L,
} from "@/config/listing.config";
import { DEFAULT_CURRENCY } from "@/lib/utils/money";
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

  // The submitted value wins, then the saved one.
  const valueOf = (key: ListingFormKey) => state.values?.[key] ?? initialValues?.[key] ?? "";

  // Props every text field needs.
  const field = (key: ListingFormKey) => ({
    id: `listing-${key}`,
    name: key,
    defaultValue: valueOf(key),
    errors: state.errors[key],
  });

  const selectedAmenities = new Set(valueOf("amenities").split(",").filter(Boolean));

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
          label={`Price per night (${DEFAULT_CURRENCY})`}
          type="number"
          min={L.price.min}
          max={L.price.max}
        />
        <FormField
          {...field("listPrice")}
          label={`Original price per night (${DEFAULT_CURRENCY}), optional`}
          type="number"
          min={L.price.min}
          max={L.price.max}
          required={false}
          hint="Set this above your price to show a discount badge and a crossed-out price."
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

      <Section title="What this place offers">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {LISTING_AMENITIES.map(({ id, label }) => (
            <label key={id} className="flex items-center gap-2 text-sm text-ink-800">
              <input
                type="checkbox"
                name="amenities"
                value={id}
                defaultChecked={selectedAmenities.has(id)}
                className="h-4 w-4 accent-brand-500"
              />
              {label}
            </label>
          ))}
        </div>

        {state.errors.amenities && (
          <ul role="alert" className="space-y-0.5 text-sm text-red-500">
            {state.errors.amenities.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        )}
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

      <Section title="Visibility">
        <label className="flex items-start gap-3 text-sm text-ink-800">
          <input
            type="checkbox"
            name="isPublished"
            value="true"
            defaultChecked={valueOf("isPublished") === "true"}
            className="mt-0.5 h-4 w-4 accent-brand-500"
          />
          <span>
            <span className="font-medium text-ink-900">Publish this listing</span>
            <span className="block text-ink-500">
              Untick to keep it as a draft that only you can see.
            </span>
          </span>
        </label>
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