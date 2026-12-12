"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { DateRange } from "react-day-picker";

import { DateSearch } from "./date-search";
import { GuestSearch } from "./guest-search";
import { LocationSearch } from "./location-search";
import { SearchButton } from "./search-button";
import { SEARCH_ROUTE } from "./search-constants";
import { SearchOverlay } from "./search-overlay";
import { buildSearchQuery, parseSearchQuery } from "./search-params";
import type {
  ActiveSearchPanel,
  GuestState,
  SearchBarProps,
  SearchPanelId,
} from "./search-types";

export function SearchBar({ initial = {} }: SearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // Values from the URL seed the state once.
  const [seed] = useState(() => parseSearchQuery(initial));
  const [location, setLocation] = useState(seed.location);
  const [range, setRange] = useState<DateRange | undefined>(seed.range);
  const [guests, setGuests] = useState<GuestState>(seed.guests);
  const [activePanel, setActivePanel] = useState<ActiveSearchPanel>(null);

  const query = useMemo(
    () => buildSearchQuery({ location, range, guests }),
    [location, range, guests]
  );

  const closePanel = useCallback(() => setActivePanel(null), []);
  const isOpen = activePanel !== null;

  // Props every field receives, built once per field.
  const panel = (id: SearchPanelId) => ({
    open: activePanel === id,
    onOpen: () => setActivePanel(id),
    onClose: closePanel,
  });

  // Click outside and Escape close the open panel.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) closePanel();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanel();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closePanel]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    closePanel();
    router.push(`${SEARCH_ROUTE}?${query.toString()}`);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <SearchOverlay open={isOpen} onClose={closePanel} />

      {/* action + hidden inputs: the search still works if JavaScript fails to load */}
      <form
        action={SEARCH_ROUTE}
        method="get"
        onSubmit={handleSubmit}
        className="relative z-50 flex flex-col gap-2 rounded-[28px] border border-ink-200 bg-surface p-2 shadow-sm md:grid md:grid-cols-[1.4fr_1.4fr_1fr_auto] md:items-center md:gap-1 md:rounded-full md:p-1.5"
      >
        <LocationSearch
          value={location}
          onChange={setLocation}
          onNext={() => setActivePanel("when")}
          {...panel("where")}
        />

        <DateSearch
          range={range}
          onChange={setRange}
          onNext={() => setActivePanel("who")}
          {...panel("when")}
        />

        <GuestSearch guests={guests} onChange={setGuests} {...panel("who")} />

        <SearchButton expanded={isOpen} />

        {[...query.entries()].map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
      </form>
    </div>
  );
}