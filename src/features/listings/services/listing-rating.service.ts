import "server-only";

import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

type Db = Prisma.TransactionClient | typeof prisma;

// Recomputes the stored average (one decimal) and count from the Review rows.
// Call it after every review is created, edited or deleted, inside the same transaction.
export async function recalculateListingRating(listingId: string, db: Db = prisma) {
  const { _avg, _count } = await db.review.aggregate({
    where: { listingId },
    _avg: { rating: true },
    _count: { _all: true },
  });

  const count = _count._all;

  await db.listing.update({
    where: { id: listingId },
    data: {
      reviewCount: count,
      ratingAverage: count > 0 && _avg.rating != null ? Math.round(_avg.rating * 10) / 10 : null,
    },
  });
}