"use client";

import { GuestPanel } from "./guest-panel";
import { searchPanelId } from "./search-constants";
import { SearchItem } from "./search-item";
import { getGuestLabel } from "./search-params";
import { SearchPanel } from "./search-panel";
import type { GuestState, PanelControl } from "./search-types";

interface GuestSearchProps extends PanelControl {
  guests: GuestState;
  onChange: (guests: GuestState) => void;
}

export function GuestSearch({ guests, onChange, open, onOpen, onClose }: GuestSearchProps) {
  const panelId = searchPanelId("who");

  return (
    <div>
      <SearchItem
        title="Who"
        value={getGuestLabel(guests)}
        filled
        open={open}
        controls={panelId}
        onClick={open ? onClose : onOpen}
      />

      {open && (
        <SearchPanel id={panelId} label="Choose guests" align="end" className="md:w-[360px]">
          <GuestPanel guests={guests} onChange={onChange} onDone={onClose} />
        </SearchPanel>
      )}
    </div>
  );
}