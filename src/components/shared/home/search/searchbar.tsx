
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import type { DateRange } from "react-day-picker";

import { hasMissingAges } from "@/features/reservations/domain/guests";
import { DateSearch } from "./date-search";
import { focusFirstMissingAge, GuestSearch } from "../guests/guest-search";
import { LocationSearch } from "./location-search";
import { SearchButton } from "./search-button";
import { SEARCH_ROUTE } from "./search-constants";
import { buildSearchQuery, parseSearchQuery } from "./search-params";
import type {
  ActiveSearchPanel,
  GuestState,
  SearchBarProps,
  SearchPanelId,
} from "./search-types";

interface PointerStart {
  pointerId: number;
  x: number;
  y: number;
  isOutside: boolean;
}

const SCROLL_THRESHOLD = 10;

export function SearchBar({ initial = {} }: SearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<PointerStart | null>(null);

  // Values from the URL seed the state once.
  const [seed] = useState(() => parseSearchQuery(initial));
  const [location, setLocation] = useState(seed.location);
  const [range, setRange] = useState<DateRange | undefined>(seed.range);
  const [guests, setGuests] = useState<GuestState>(seed.guests);
  const [activePanel, setActivePanel] =
    useState<ActiveSearchPanel>(null);

  const query = useMemo(
    () => buildSearchQuery({ location, range, guests }),
    [location, range, guests]
  );

  const closePanel = useCallback(() => {
    setActivePanel(null);
  }, []);

  const isOpen = activePanel !== null;

  // Props every field receives.
  const panel = (id: SearchPanelId) => ({
    open: activePanel === id,
    onOpen: () => setActivePanel(id),
    onClose: closePanel,
  });

  // Close on outside clicks, but ignore scrolling gestures.
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const isOutside =
        !containerRef.current?.contains(event.target as Node);

      if (!isOutside) {
        pointerStartRef.current = null;
        return;
      }

      pointerStartRef.current = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        isOutside,
      };
    };

    const handlePointerUp = (event: PointerEvent) => {
      const start = pointerStartRef.current;

      if (!start || start.pointerId !== event.pointerId) return;

      pointerStartRef.current = null;

      const deltaX = Math.abs(event.clientX - start.x);
      const deltaY = Math.abs(event.clientY - start.y);

      const hasScrolled =
        deltaX > SCROLL_THRESHOLD || deltaY > SCROLL_THRESHOLD;

      const isStillOutside =
        !containerRef.current?.contains(event.target as Node);

      // Only close when the user clicks outside without scrolling.
      if (start.isOutside && isStillOutside && !hasScrolled) {
        closePanel();
      }
    };

    const handlePointerCancel = () => {
      // A cancelled pointer can happen during touch scrolling.
      // Never close the panel for a cancelled gesture.
      pointerStartRef.current = null;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        pointerStartRef.current = null;
        closePanel();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerCancel);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerCancel);
      document.removeEventListener("keydown", handleKeyDown);

      pointerStartRef.current = null;
    };
  }, [isOpen, closePanel]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // A child without an age can't be priced.
    // Reopen the guests panel and focus the missing age field.
    if (hasMissingAges(guests.childAges)) {
      setActivePanel("who");

      window.setTimeout(() => {
        focusFirstMissingAge(guests.childAges);
      }, 0);

      return;
    }

    closePanel();
    router.push(`${SEARCH_ROUTE}?${query.toString()}`);
  };

  return (
    <div ref={containerRef} className="relative w-full">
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
          {...panel("when")}
        />

        <GuestSearch
          guests={guests}
          onChange={setGuests}
          {...panel("who")}
        />

        <SearchButton expanded={isOpen} />

        {[...query.entries()].map(([name, value]) => (
          <input
            key={name}
            type="hidden"
            name={name}
            value={value}
          />
        ))}
      </form>
    </div>
  );
}
