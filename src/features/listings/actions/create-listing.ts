"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireUser } from "@/lib/auth/session";
import { createListing } from "../services/listing.service";
import type { ListingActionState } from "../types";
import { parseListingForm } from "../utils/listing-form";

export async function createListingAction(
  _prev: ListingActionState,
  formData: FormData
): Promise<ListingActionState> {
  const user = await requireUser();
  const { values, data, errors } = parseListingForm(formData);

  if (!data) return { success: false, errors: errors ?? {}, values };

  try {
    await createListing(user.id, data);
  } catch (error) {
    console.error("[listings] create failed:", error);
    return {
      success: false,
      errors: {},
      message: "We couldn't save your listing. Please try again.",
      values,
    };
  }

  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath("/hosting/listings");
  redirect("/hosting/listings"); // outside try/catch: redirect() works by throwing
}