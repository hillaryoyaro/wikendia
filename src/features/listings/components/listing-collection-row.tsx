
import { HomeCollection } from "../config/home-collections";
import { getListings } from "../services/listing.service";
import { ListingRow } from "./listing-row";

export async function ListingCollectionRow({ collection }: { collection: HomeCollection }) {
  const { query, href, nights } = collection.resolve();

  let items;
  try {
    items = await getListings(query);
  } catch (error) {
    console.error(`[home] ${collection.id} failed:`, error);
    return null; // the rest of the page still renders
  }

  if (items.length === 0) return null; // no empty sections

  return (
    <ListingRow
      title={collection.title}
      href={href}
      items={items}
      nights={nights}
      variant={collection.variant}
    />
  );
}