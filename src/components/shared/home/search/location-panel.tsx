import { LocationItem } from "./location-item";
import { filterDestinations } from "./locations";

type LocationPanelProps = { query: string; onSelect: (name: string) => void };

export function LocationPanel({ query, onSelect }: LocationPanelProps) {
  const results = filterDestinations(query);

  return (
    <div className="max-h-[50dvh] overflow-y-auto">
      <p className="px-3 pb-2 text-xs font-semibold text-ink-500">
        {query.trim() ? "Suggestions" : "Popular destinations"}
      </p>

      {results.length > 0 ? (
        <ul>
          {results.map((destination) => (
            <li key={destination.name}>
              <LocationItem destination={destination} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-3 py-4 text-sm text-ink-600">
          No matching destinations. Press Search to look anyway.
        </p>
      )}
    </div>
  );
}