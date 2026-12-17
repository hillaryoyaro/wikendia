import { PageSection } from "@/components/shared/common/page-section";
import { ScrollRow } from "@/components/shared/common/scroll-row";
import type { ListingTileData } from "../types";
import { ListingCard, type ListingCardVariant } from "./listing-card";

// Card widths per breakpoint: the next card always peeks in, so people know it scrolls.
export const ROW_ITEM_CLASS = "w-[46%] shrink-0 snap-start sm:w-[31%] md:w-[23%] lg:w-[18%]";

type ListingRowProps = {
  title: string;
  href: string; // where the chevron leads
  items: ListingTileData[];
  nights?: number;
  variant?: ListingCardVariant;
};

export const ListingRow = ({ title, href, items, nights, variant }: ListingRowProps) => (
  <PageSection title={title} href={href}>
    <ScrollRow label={title}>
      {items.map((item) => (
        <li key={item.id} className={ROW_ITEM_CLASS}>
          <ListingCard item={item} variant={variant} nights={nights} />
        </li>
      ))}
    </ScrollRow>
  </PageSection>
);