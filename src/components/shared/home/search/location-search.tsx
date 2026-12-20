
"use client";

import { X } from "lucide-react";

import { LocationPanel } from "./location-panel";
import { searchPanelId } from "./search-constants";
import { SearchFieldTitle } from "./search-item";
import { SearchPanel } from "./search-panel";
import type { PanelControl } from "./search-types";

interface LocationSearchProps
  extends Pick<PanelControl, "open" | "onOpen"> {
  value: string;
  onChange: (value: string) => void;
  onNext?: () => void;
}

export function LocationSearch({
  value,
  onChange,
  onNext,
  open,
  onOpen,
}: LocationSearchProps) {
  const panelId = searchPanelId("where");

  const select = (name: string) => {
    onChange(name);
    onNext?.();
  };

  // Clear destination without closing the suggestions panel.
  const handleClear = () => {
    onChange("");
    onOpen();
  };

  return (
    <div className="relative w-full min-w-0">
      {/* Where field */}
      <div
        className={`relative flex w-full min-w-0 items-center justify-between rounded-2xl px-5 py-2.5 text-left transition max-md:border max-md:border-ink-200 md:rounded-full ${
          open
            ? "bg-surface shadow-lg ring-1 ring-ink-200"
            : "hover:bg-ink-100"
        }`}
      >
        <label className="flex min-w-0 flex-1 flex-col justify-center">
          <SearchFieldTitle>Where</SearchFieldTitle>

          <input
            role="combobox"
            aria-expanded={open}
            aria-controls={panelId}
            aria-autocomplete="list"
            autoComplete="off"
            value={value}
            placeholder="Search destinations"
            onFocus={onOpen}
            onChange={(event) => {
              onChange(event.target.value);
              onOpen();
            }}
            className="w-full min-w-0 truncate bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500"
          />
        </label>

        {/* Clear destination */}
        {value.trim().length > 0 && (
          <button
            type="button"
            aria-label="Clear destination"
            title="Clear destination"
            onClick={handleClear}
            className="ml-3 flex size-7 shrink-0 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-200 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <X
              className="size-4"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Destination suggestions */}
      {open && (
        <SearchPanel
          id={panelId}
          label="Destinations"
          align="start"
          className="md:w-[420px]"
        >
          <LocationPanel
            query={value}
            onSelect={select}
          />
        </SearchPanel>
      )}
    </div>
  );
}
