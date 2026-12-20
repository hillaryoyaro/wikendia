
"use client";

import { GuestPanel } from "./guest-panel";
import { DEFAULT_GUESTS, searchPanelId } from "./search-constants";
import { SearchItem } from "./search-item";
import { SearchPanel } from "./search-panel";
import type { GuestState, PanelControl } from "./search-types";

interface GuestSearchProps extends PanelControl {
  guests: GuestState;
  onChange: (guests: GuestState) => void;
}

export function GuestSearch({
  guests,
  onChange,
  open,
  onOpen,
  onClose,
}: GuestSearchProps) {
  const panelId = searchPanelId("who");

  // Count adults and children as guests.
  const guestCount = guests.adults + guests.children;

  // Keep infants and pets separate from the guest count.
  const getWhoLabel = () => {
    const parts: string[] = [];

    if (guestCount > 0) {
      parts.push(
        `${guestCount} ${guestCount === 1 ? "guest" : "guests"}`
      );
    }

    if (guests.infants > 0) {
      parts.push(
        `${guests.infants} ${guests.infants === 1 ? "infant" : "infants"}`
      );
    }

    if (guests.pets) {
      parts.push("1 pet");
    }

    return parts.join(", ");
  };

  // Determine whether the selection differs from the defaults.
  const hasSelection =
    guests.adults !== DEFAULT_GUESTS.adults ||
    guests.children !== DEFAULT_GUESTS.children ||
    guests.infants !== DEFAULT_GUESTS.infants ||
    guests.rooms !== DEFAULT_GUESTS.rooms ||
    guests.holiday !== DEFAULT_GUESTS.holiday ||
    guests.pets !== DEFAULT_GUESTS.pets;

  // Show Add guests until the user changes the default selection.
  const label = hasSelection ? getWhoLabel() : "Add guests";

  // Reset all guest options to their original defaults.
  const handleClear = () => {
    onChange({ ...DEFAULT_GUESTS });
  };

  return (
    <div>
      <SearchItem
        title="Who"
        value={label}
        filled={hasSelection}
        open={open}
        controls={panelId}
        onClick={open ? onClose : onOpen}
        onClear={handleClear}
      />

      {open && (
        <SearchPanel
          id={panelId}
          label="Choose guests"
          align="end"
          className="md:w-[360px]"
        >
          <GuestPanel
            guests={guests}
            onChange={onChange}
            onDone={onClose}
          />
        </SearchPanel>
      )}
    </div>
  );
}
