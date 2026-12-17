
"use client";

import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  currencies,
  DEFAULT_PREFERENCES,
  languages,
  PREFERENCES_KEY,
  type Preferences,
} from "@/config/locale.config";

const SELECT_CLASS =
  "w-full rounded-xl border border-ink-300 bg-surface px-3.5 py-2.5 text-sm text-ink-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-300";

type PrefSelectProps = {
  id: string;
  label: string;
  value: string;
  options: readonly { code: string; label: string }[];
  onChange: (value: string) => void;
};

const PrefSelect = ({
  id,
  label,
  value,
  options,
  onChange,
}: PrefSelectProps) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-brand-700"
    >
      {label}
    </label>

    <select
      id={id}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={SELECT_CLASS}
    >
      {options.map((option) => (
        <option key={option.code} value={option.code}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

type LocaleDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const LocaleDialog = ({
  open,
  onOpenChange,
}: LocaleDialogProps) => {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFERENCES);

  // Load saved preferences whenever the panel opens.
  useEffect(() => {
    if (!open) return;

    try {
      const saved = localStorage.getItem(PREFERENCES_KEY);

      if (saved) {
        setPrefs({
          ...DEFAULT_PREFERENCES,
          ...JSON.parse(saved),
        });
      } else {
        setPrefs(DEFAULT_PREFERENCES);
      }
    } catch {
      // Storage unavailable or corrupted: keep the defaults.
      setPrefs(DEFAULT_PREFERENCES);
    }
  }, [open]);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
    } catch {
      // Storage unavailable: preferences will not persist.
    }

    onOpenChange(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      modal={false}
    >
      <DialogContent
        data-locale-dialog
        className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-0 overflow-hidden rounded-2xl border border-ink-200 bg-surface p-0 shadow-2xl"
      >
        {/* Dialog header */}
        <DialogHeader className="border-b border-ink-200 bg-brand-50 px-6 py-5 text-center">
          <DialogTitle className="text-base font-semibold text-brand-700">
            Languages & currency
          </DialogTitle>

          <DialogDescription className="sr-only">
            Choose your language and the currency prices are shown in.
          </DialogDescription>
        </DialogHeader>

        {/* Preferences form */}
        <form onSubmit={handleSave} className="space-y-5 px-6 py-6">
          <PrefSelect
            id="pref-language"
            label="Language"
            value={prefs.language}
            options={languages}
            onChange={(language) =>
              setPrefs((previous) => ({
                ...previous,
                language,
              }))
            }
          />

          <PrefSelect
            id="pref-currency"
            label="Currency"
            value={prefs.currency}
            options={currencies}
            onChange={(currency) =>
              setPrefs((previous) => ({
                ...previous,
                currency,
              }))
            }
          />

          {/* Save button */}
          <Button
            type="submit"
            className="w-full bg-brand-700 font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-brand-800 focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2"
          >
            Save preferences
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
