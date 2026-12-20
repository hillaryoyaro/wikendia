
"use client";

import {
  ageSelectId,
  DEFAULT_GUESTS,
  getGuestLabel,
  type GuestState,
} from "@/components/shared/home/guests/guest-state";
import { GuestPanel } from "./guest-panel";
import { GUEST_FIELDS_ID, searchPanelId } from "../search/search-constants";
import { SearchItem } from "../search/search-item";
import { SearchPanel } from "../search/search-panel";
import type { PanelControl } from "../search/search-types";


// Moves focus to the first child whose age is still empty.
// Returns false when no missing age is found.
export function focusFirstMissingAge(childAges: GuestState["childAges"]) {
  const index = childAges.findIndex((age) => age === null);
  if (index === -1) return false;

  document.getElementById(ageSelectId(GUEST_FIELDS_ID, index))?.focus();
  return true;
}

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

  // Check whether the guest selection differs from the defaults.
  const hasSelection =
    guests.adults !== DEFAULT_GUESTS.adults ||
    guests.childAges.length !== DEFAULT_GUESTS.childAges.length ||
    guests.rooms !== DEFAULT_GUESTS.rooms ||
    guests.pets !== DEFAULT_GUESTS.pets ||
    guests.holiday !== DEFAULT_GUESTS.holiday;

  // Reset guest selection to the original default state.
  const handleClear = () => {
    onChange({ ...DEFAULT_GUESTS });
  };

  // Show Add guests until the user changes the default selection.
  const guestLabel = hasSelection
    ? getGuestLabel(guests)
    : "Add guests";

  return (
    <div>
      <SearchItem
        title="Who"
        value={guestLabel}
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
          className="md:max-h-[70dvh] md:w-[380px] md:overflow-y-auto"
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
