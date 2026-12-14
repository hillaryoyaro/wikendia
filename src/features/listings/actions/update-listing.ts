"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { listingHref } from "@/config/listing.config";
import { requireUser } from "@/lib/auth/session";
import { updateListing } from "../services/listing.service";
import type { ListingActionState } from "../types";
import { parseListingForm } from "../utils/listing-form";

export async function updateListingAction(
  listingId: string,
  _prev: ListingActionState,
  formData: FormData
): Promise<ListingActionState> {
  const user = await requireUser();
  const { values, data, errors } = parseListingForm(formData);

  if (!data) return { success: false, errors: errors ?? {}, values };

  let updated = false;
  try {
    updated = await updateListing(listingId, user.id, data);
  } catch (error) {
    console.error("[listings] update failed:", error);
    return {
      success: false,
      errors: {},
      message: "We couldn't save your changes. Please try again.",
      values,
    };
  }

  if (!updated) {
    return { success: false, errors: {}, message: "That listing wasn't found.", values };
  }

  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath(listingHref(listingId));
  revalidatePath("/hosting/listings");
  redirect("/hosting/listings");
}