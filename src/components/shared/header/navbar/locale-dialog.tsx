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
  "w-full rounded-xl border border-ink-300 bg-surface px-3.5 py-2.5 text-sm text-ink-800 outline-none ring-brand-300 focus:ring-2";

type PrefSelectProps = {
  id: string;
  label: string;
  value: string;
  options: readonly { code: string; label: string }[];
  onChange: (value: string) => void;
};

const PrefSelect = ({ id, label, value, options, onChange }: PrefSelectProps) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-800">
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

export const LocaleDialog = ({ open, onOpenChange }: LocaleDialogProps) => {
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFERENCES);

  // Load saved choices each time the dialog opens.
  useEffect(() => {
    if (!open) return;
    try {
      const saved = localStorage.getItem(PREFERENCES_KEY);
      if (saved) setPrefs({ ...DEFAULT_PREFERENCES, ...JSON.parse(saved) });
    } catch {
      // Storage unavailable or corrupted: keep the defaults.
    }
  }, [open]);

  function handleSave(event: FormEvent) {
    event.preventDefault();
    try {
      localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
    } catch {
      // Storage unavailable: the choice just won't persist.
    }
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="border-b border-ink-200 px-6 py-4 text-center">
          <DialogTitle className="text-base font-semibold text-ink-900">
            Languages & currency
          </DialogTitle>
          <DialogDescription className="sr-only">
            Choose your language and the currency prices are shown in.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSave} className="space-y-4 px-6 py-6">
          <PrefSelect
            id="pref-language"
            label="Language"
            value={prefs.language}
            options={languages}
            onChange={(language) => setPrefs((p) => ({ ...p, language }))}
          />
          <PrefSelect
            id="pref-currency"
            label="Currency"
            value={prefs.currency}
            options={currencies}
            onChange={(currency) => setPrefs((p) => ({ ...p, currency }))}
          />
          <Button type="submit" className="w-full">
            Save
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};