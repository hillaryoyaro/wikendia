"use server";

import { revalidatePath } from "next/cache";

import { requireUser } from "@/lib/auth/session";
import { deleteListing } from "../services/listing.service";

type DeleteListingResult = { ok: boolean; message?: string };

export async function deleteListingAction(listingId: string): Promise<DeleteListingResult> {
  const user = await requireUser();

  try {
    const result = await deleteListing(listingId, user.id);

    if (result === "has_upcoming") {
      return { ok: false, message: "This listing has upcoming bookings. Cancel them first." };
    }
    if (result === "not_found") return { ok: false, message: "That listing wasn't found." };
  } catch (error) {
    console.error("[listings] delete failed:", error);
    return { ok: false, message: "We couldn't delete this listing. Please try again." };
  }

  revalidatePath("/");
  revalidatePath("/listings");
  revalidatePath("/hosting/listings");
  return { ok: true };
}