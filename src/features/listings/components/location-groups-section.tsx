import { PageSection } from "@/components/shared/common/page-section";
import { appendQuery } from "@/lib/utils/url";
import { getListingGroupsByLocation } from "../services/listing.service";
import { ListingGrid } from "./listing-grid";

// "New York, United States" -> "New York"
const cityName = (location: string) => location.split(",")[0].trim();

type LocationGroupsSectionProps = { groups?: number; perGroup?: number };

export async function LocationGroupsSection({ groups, perGroup }: LocationGroupsSectionProps) {
  let sections;
  try {
    sections = await getListingGroupsByLocation(groups, perGroup);
  } catch (error) {
    console.error("[home] location groups failed:", error);
    return null;
  }

  return (
    <>
      {sections
        .filter(({ items }) => items.length > 0)
        .map(({ location, items }) => (
          <PageSection
            key={location}
            title={`Stays in ${cityName(location)}`}
            href={appendQuery("/listings", { location })}
          >
            <ListingGrid items={items} variant="deal" />
          </PageSection>
        ))}
    </>
  );
}