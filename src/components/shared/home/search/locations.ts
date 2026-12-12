export type Destination = { name: string; region: string };

// Replace with data from features/destinations once it is loaded from the database.
export const DESTINATIONS: Destination[] = [
  { name: "Mombasa", region: "Coast, Kenya" },
  { name: "Diani Beach", region: "Kwale, Kenya" },
  { name: "Watamu", region: "Kilifi, Kenya" },
  { name: "Malindi", region: "Kilifi, Kenya" },
  { name: "Lamu", region: "Lamu, Kenya" },
  { name: "Nairobi", region: "Nairobi, Kenya" },
  { name: "Naivasha", region: "Nakuru, Kenya" },
  { name: "Maasai Mara", region: "Narok, Kenya" },
  { name: "Nakuru", region: "Nakuru, Kenya" },
  { name: "Amboseli", region: "Kajiado, Kenya" },
  { name: "Kisumu", region: "Lake Victoria, Kenya" },
];

const POPULAR_COUNT = 6;

export function filterDestinations(query: string) {
  const text = query.trim().toLowerCase();
  if (!text) return DESTINATIONS.slice(0, POPULAR_COUNT);

  return DESTINATIONS.filter((item) => `${item.name} ${item.region}`.toLowerCase().includes(text));
}