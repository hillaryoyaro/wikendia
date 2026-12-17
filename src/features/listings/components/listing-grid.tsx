import type { ListingTileData } from "../types";
import { ListingCard, type ListingCardVariant } from "./listing-card";

const LAYOUT = {
  // Your snippet's columns: 2 on phones, 3 on tablets, 4 on desktop.
  home: "grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-4",
  results: "grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

type ListingGridProps = {
  items: ListingTileData[];
  variant?: ListingCardVariant;
  nights?: number;
  layout?: keyof typeof LAYOUT;
};

export const ListingGrid = ({ items, variant, nights, layout = "home" }: ListingGridProps) => (
  <ul className={LAYOUT[layout]}>
    {items.map((item) => (
      <li key={item.id}>
        <ListingCard item={item} variant={variant} nights={nights} />
      </li>
    ))}
  </ul>
);