"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { PET_FRIENDLY_AMENITY, listingHref } from "@/config/listing.config";
import {
  MAX_BOOKING_NIGHTS,
  MIN_BOOKING_NIGHTS,
} from "@/features/reservations/domain/booking-rules";
import { getPartyProblem, tryParseAges } from "@/features/reservations/domain/guests";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { countNights, localDayToUtc, parseDayString } from "@/lib/utils/day";
import { readForm } from "@/lib/utils/form";

export type ReserveState = { success: boolean; message?: string };

type Outcome = { ok: true } | { ok: false; message: string };

const fail = (message: string): ReserveState => ({ success: false, message });

export async function reserveListing(
  _prev: ReserveState,
  formData: FormData
): Promise<ReserveState> {
  const raw = readForm(
    formData,
    ["listingId", "checkIn", "checkOut", "adults", "ages", "pets"] as const
  );

  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?callbackUrl=${encodeURIComponent(listingHref(raw.listingId))}`);
  }

  const checkIn = parseDayString(raw.checkIn);
  const checkOut = parseDayString(raw.checkOut);
  const adults = Number(raw.adults);
  const childAges = tryParseAges(raw.ages);
  const hasPets = raw.pets === "1";

  if (!raw.listingId || !checkIn || !checkOut) return fail("Choose your check-in and check-out dates.");
  if (!childAges) return fail("Choose a valid age for each child.");
  if (checkIn < localDayToUtc(new Date())) return fail("Check-in can't be in the past.");

  const nights = countNights(checkIn, checkOut);
  if (nights < MIN_BOOKING_NIGHTS) return fail("A stay needs at least one night.");
  if (nights > MAX_BOOKING_NIGHTS) return fail(`Stays are limited to ${MAX_BOOKING_NIGHTS} nights.`);

  let outcome: Outcome;
  try {
    outcome = await prisma.$transaction(async (tx): Promise<Outcome> => {
      // One booking at a time per listing, so two people can't take the same nights.
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${raw.listingId}))`;

      const listing = await tx.listing.findUnique({
        where: { id: raw.listingId },
        select: {
          userId: true,
          guestCount: true,
          pricePerNight: true,
          isPublished: true,
          amenities: true,
        },
      });

      if (!listing || !listing.isPublished) {
        return { ok: false, message: "This place is no longer available." };
      }
      if (listing.userId === user.id) return { ok: false, message: "You can't book your own listing." };

      const problem = getPartyProblem({ adults, childAges }, listing.guestCount);
      if (problem) return { ok: false, message: problem };

      if (hasPets && !listing.amenities.includes(PET_FRIENDLY_AMENITY)) {
        return { ok: false, message: "This place doesn't allow pets." };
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
          adults,
          childAges, // saved with the booking: one age per child at check-out
          hasPets,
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