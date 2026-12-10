"use client";

import { useState } from "react";
import { Globe } from "lucide-react";

import { LocaleDialog } from "./locale-dialog";

export const LocaleButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label="Choose language and currency"
        onClick={() => setOpen(true)}
        className="hidden h-10 w-10 items-center justify-center rounded-full text-ink-700 transition hover:bg-ink-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30 md:inline-flex"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
      </button>

      <LocaleDialog open={open} onOpenChange={setOpen} />
    </>
  );
};