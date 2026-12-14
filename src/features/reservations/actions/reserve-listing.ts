"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { MAX_STAY_NIGHTS, listingHref } from "@/config/listing.config";
import { getCurrentUser } from "@/lib/auth/session";
import { countNights, localDayToUtc, parseDayString } from "@/lib/utils/day";
import { readForm } from "@/lib/utils/form";
import { prisma } from "@/lib/prisma";

export type ReserveState = { success: boolean; message?: string };

type Outcome = { ok: true } | { ok: false; message: string };

const fail = (message: string): ReserveState => ({ success: false, message });

export async function reserveListing(
  _prev: ReserveState,
  formData: FormData
): Promise<ReserveState> {
  const raw = readForm(formData, ["listingId", "checkIn", "checkOut", "guests"] as const);

  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(listingHref(raw.listingId))}`);
  }

  const checkIn = parseDayString(raw.checkIn);
  const checkOut = parseDayString(raw.checkOut);
  const guests = Number(raw.guests);

  if (!raw.listingId || !checkIn || !checkOut) return fail("Choose your check-in and check-out dates.");
  if (!Number.isInteger(guests) || guests < 1) return fail("Choose how many guests are coming.");
  if (checkIn < localDayToUtc(new Date())) return fail("Check-in can't be in the past.");

  const nights = countNights(checkIn, checkOut);
  if (nights < 1) return fail("A stay needs at least one night.");
  if (nights > MAX_STAY_NIGHTS) return fail(`Stays are limited to ${MAX_STAY_NIGHTS} nights.`);

  let outcome: Outcome;
  try {
    outcome = await prisma.$transaction(async (tx): Promise<Outcome> => {
      // One booking at a time per listing, so two people can't take the same nights.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${raw.listingId}))`;

      const listing = await tx.listing.findUnique({
        where: { id: raw.listingId },
        select: { userId: true, guestCount: true, pricePerNight: true },
      });

      if (!listing) return { ok: false, message: "This place is no longer available." };
      if (listing.userId === user.id) return { ok: false, message: "You can't book your own listing." };
      if (guests > listing.guestCount) {
        return { ok: false, message: `This place sleeps up to ${listing.guestCount} guests.` };
      }

      const clashes = await tx.reservation.count({
        where: { listingId: raw.listingId, startDate: { lt: checkOut }, endDate: { gt: checkIn } },
      });
      if (clashes > 0) return { ok: false, message: "Those dates were just booked. Choose different dates." };

      await tx.reservation.create({
        data: {
          userId: user.id,
          listingId: raw.listingId,
          startDate: checkIn,
          endDate: checkOut,
          totalPrice: listing.pricePerNight * nights,
        },
      });
      return { ok: true };
    });
  } catch (error) {
    console.error("[reserve] failed:", error);
    return fail("We couldn't complete your booking. Please try again.");
  }

  if (!outcome.ok) return fail(outcome.message);

  revalidatePath(listingHref(raw.listingId));
  revalidatePath("/account/bookings");
  redirect("/account/bookings?reserved=1");
}