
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
}

export function DateSearch({
  range,
  onChange,
  open,
  onOpen,
  onClose,
}: DateSearchProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const panelId = searchPanelId("when");

  const hasSelectedDate = Boolean(range?.from);

  const handleSelect = (next: DateRange | undefined) => {
    // Prevent selecting the same day for check-in and checkout.
    const value: DateRange | undefined =
      next?.from && next.to && isSameDay(next.from, next.to)
        ? { from: next.from }
        : next;

    onChange(value);

    // Keep the calendar open after selecting dates.
    // The user decides when to close it.
  };

  const handleClear = () => {
    onChange(undefined);
  };

  const handleDone = () => {
    // Done becomes active once at least one date is selected.
    if (hasSelectedDate) {
      onClose();
    }
  };

  return (
    <div>
      <SearchItem
        title="When"
        value={getDateLabel(range)}
        filled={hasSelectedDate}
        open={open}
        controls={panelId}
        onClick={open ? onClose : onOpen}
        onClear={handleClear}
      />

      {open && (
        <SearchPanel
          id={panelId}
          label="Choose dates"
          className="md:w-max md:max-w-[calc(100vw-2rem)]"
        >
          <div className="flex flex-col gap-4">
            {/* Calendar */}
            <div className="flex justify-center">
              <Calendar
                mode="range"
                selected={range}
                onSelect={handleSelect}
                defaultMonth={range?.from}
                numberOfMonths={isDesktop ? 2 : 1}
                min={1}
                disabled={{ before: startOfToday() }}
                classNames={{
                  months: "relative flex flex-row gap-8",
                }}
              />
            </div>

            {/* Calendar actions */}
            <div className="flex items-center justify-between border-t border-ink-100 pt-4">
              <button
                type="button"
                onClick={handleClear}
                disabled={!hasSelectedDate}
                className="text-sm font-medium text-ink-600 underline underline-offset-4 transition hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear dates
              </button>

              <button
                type="button"
                onClick={handleDone}
                disabled={!hasSelectedDate}
                className="rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Done
              </button>
            </div>
          </div>
        </SearchPanel>
      )}
    </div>
  );
}
