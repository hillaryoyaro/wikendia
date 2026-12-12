"use client";

import { isSameDay, startOfToday } from "date-fns";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";
import { searchPanelId } from "./search-constants";
import { SearchItem } from "./search-item";
import { getDateLabel } from "./search-params";
import { SearchPanel } from "./search-panel";
import type { PanelControl } from "./search-types";
import { useMediaQuery } from "./use-media-query";

interface DateSearchProps extends PanelControl {
  range: DateRange | undefined;
  onChange: (range: DateRange | undefined) => void;
  onNext?: () => void; // opens the next panel once a full range is chosen
}

export function DateSearch({ range, onChange, onNext, open, onOpen, onClose }: DateSearchProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const panelId = searchPanelId("when");

  const handleSelect = (next: DateRange | undefined) => {
    // Same-day check-in and check-out is not a stay: keep waiting for the check-out.
    const value: DateRange | undefined =
      next?.from && next.to && isSameDay(next.from, next.to) ? { from: next.from } : next;

    onChange(value);
    if (value?.from && value.to) onNext?.();
  };

  return (
    <div>
      <SearchItem
        title="When"
        value={getDateLabel(range)}
        filled={!!range?.from}
        open={open}
        controls={panelId}
        onClick={open ? onClose : onOpen}
      />

      {open && (
        <SearchPanel
          id={panelId}
          label="Choose dates"
          className="md:w-max md:max-w-[calc(100vw-2rem)]"
        >
          <div className="flex justify-center">
            <Calendar
              mode="range"
              selected={range}
              onSelect={handleSelect}
              defaultMonth={range?.from}
              numberOfMonths={isDesktop ? 2 : 1}
              disabled={{ before: startOfToday() }}
              // Forces the two months side by side, whatever the default layout is.
              classNames={{ months: "relative flex flex-row gap-8" }}
            />
          </div>
        </SearchPanel>
      )}
    </div>
  );
}