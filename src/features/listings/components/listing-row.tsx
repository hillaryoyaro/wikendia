import { PageSection } from "@/components/shared/common/page-section";
import { ScrollRow } from "@/components/shared/common/scroll-row";
import type { ListingTileData } from "../types";
import { ListingTile } from "./listing-tile";

// Tile widths per breakpoint: the next tile always peeks in, so people know it scrolls.
export const ROW_ITEM_CLASS = "w-[46%] shrink-0 snap-start sm:w-[31%] md:w-[23%] lg:w-[18%]";

type ListingRowProps = {
  title: string;
  href: string; // where the chevron leads (the prefilled search)
  items: ListingTileData[];
  nights?: number;
};

export const ListingRow = ({ title, href, items, nights }: ListingRowProps) => (
  <PageSection title={title} href={href}>
    <ScrollRow label={title}>
      {items.map((item) => (
        <li key={item.id} className={ROW_ITEM_CLASS}>
          <ListingTile item={item} nights={nights} />
        </li>
      ))}
    </ScrollRow>
  </PageSection>
);