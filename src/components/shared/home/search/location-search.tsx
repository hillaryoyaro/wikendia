"use client";

import { LocationPanel } from "./location-panel";
import { searchPanelId } from "./search-constants";
import { SearchFieldTitle, searchFieldClass } from "./search-item";
import { SearchPanel } from "./search-panel";
import type { PanelControl } from "./search-types";

interface LocationSearchProps extends Pick<PanelControl, "open" | "onOpen"> {
  value: string;
  onChange: (value: string) => void;
  onNext?: () => void; // opens the next panel after a suggestion is chosen
}

export function LocationSearch({ value, onChange, onNext, open, onOpen }: LocationSearchProps) {
  const panelId = searchPanelId("where");

  const select = (name: string) => {
    onChange(name);
    onNext?.();
  };

  return (
    <div>
      <label className={searchFieldClass({ open })}>
        <SearchFieldTitle>Where</SearchFieldTitle>

        {/* No `name`: the form's hidden inputs carry the value, so it is never sent twice */}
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
          className="w-full truncate bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500"
        />
      </label>

      {open && (
        <SearchPanel id={panelId} label="Destinations" align="start" className="md:w-[420px]">
          <LocationPanel query={value} onSelect={select} />
        </SearchPanel>
      )}
    </div>
  );
}