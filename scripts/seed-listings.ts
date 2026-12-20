import "dotenv/config";

import { LISTING_AMENITY_IDS } from "../src/config/listing.config";
import { US_LISTINGS_SEED } from "../src/data/seed/listings";
import { prisma } from "../src/lib/prisma";

const HOST_DOMAIN = "demo.wikendia.local";
const DEFAULT_AMENITIES = ["wifi", "kitchen", "air_conditioning"];

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// First match wins. Ids must exist in LISTING_CATEGORIES (config/listing.config.ts).
const CATEGORY_RULES: [string, RegExp][] = [
  ["beachfront", /beach|ocean|coast|shore|bay|pier|waterfront|river/i],
  ["mountain", /mountain|hill|cabin|ridge|canyon|lake/i],
  ["countryside", /farm|ranch|countryside|cottage|vineyard/i],
  ["luxury", /luxury|penthouse|villa|estate|designer|mansion/i],
];

const guessCategory = (title: string) =>
  CATEGORY_RULES.find(([, rule]) => rule.test(title))?.[0] ?? "city";

// Stops the seed before anything is written if the data would produce a broken card.
function validateSeed() {
  const ids = new Set<string>();
  const problems: string[] = [];

  for (const property of US_LISTINGS_SEED) {
    if (ids.has(property.id)) problems.push(`${property.id}: duplicate id`);
    ids.add(property.id);

    if (!(property.rating >= 0 && property.rating <= 5)) {
      problems.push(`${property.id}: rating ${property.rating} is outside 0-5`);
    }
    if (property.listPrice != null && property.listPrice <= property.pricePerNight) {
      problems.push(`${property.id}: listPrice must be above pricePerNight`);
    }
    for (const amenity of property.amenities ?? []) {
      if (!LISTING_AMENITY_IDS.includes(amenity)) {
        problems.push(`${property.id}: unknown amenity "${amenity}"`);
      }
    }
  }

  if (problems.length > 0) {
    console.error("Seed data problems:\n - " + problems.join("\n - "));
    process.exit(1);
  }
}

async function main() {
  validateSeed();

  // 1. One demo host account per host name in the seed.
  const hostIds = new Map<string, string>();

  for (const name of new Set(US_LISTINGS_SEED.map((property) => property.hostName))) {
    const firstName = name.replace(/^Host\s+/i, "");
    const email = `host-${slugify(firstName)}@${HOST_DOMAIN}`;

    const host = await prisma.user.upsert({
      where: { email },
      create: { email, name, firstName, emailVerified: new Date() },
      update: { name },
      select: { id: true },
    });
    hostIds.set(name, host.id);
  }

  // 2. The listings, keyed by the seed id so /listings/ny-1 works.
  let featuredCount = 0;

  for (const property of US_LISTINGS_SEED) {
    const rooms = Math.max(1, Math.ceil(property.maxGuests / 3));

    const data = {
      title: property.title,
      description: `${property.title} in ${property.city}. Sleeps up to ${property.maxGuests} guests across ${rooms} bedrooms. Hosted by ${property.hostName}.`,
      imageSrc: property.image,
      imageGallery: [],
      category: guessCategory(property.title),
      amenities: property.amenities ?? DEFAULT_AMENITIES,
      roomCount: rooms,
      bathroomCount: Math.max(1, Math.ceil(rooms / 2)),
      guestCount: property.maxGuests,
      locationValue: property.city,
      pricePerNight: property.pricePerNight,
      listPrice: property.listPrice ?? null,
      isPublished: true,
      isFeatured: property.featured ?? false,
      featuredOrder: property.featured ? featuredCount++ : 0,
      ratingAverage: property.rating,
      reviewCount: property.reviewCount ?? 0,
      userId: hostIds.get(property.hostName)!,
    };

    await prisma.listing.upsert({
      where: { id: property.id },
      create: { id: property.id, ...data },
      update: data,
    });
  }

  // 3. Read back what is really in the database, as proof.
  const [total, rated, deals, featured] = await Promise.all([
    prisma.listing.count(),
    prisma.listing.count({ where: { ratingAverage: { not: null } } }),
    prisma.listing.count({ where: { listPrice: { not: null } } }),
    prisma.listing.count({ where: { isFeatured: true } }),
  ]);

  console.log(`Seeded ${US_LISTINGS_SEED.length} listings for ${hostIds.size} demo hosts.`);
  console.log({ total, rated, deals, featured });
}

main()
  .catch((error) => {
    console.error("seed-listings failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());