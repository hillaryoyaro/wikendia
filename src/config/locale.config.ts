export const PREFERENCES_KEY = "wikendia:preferences";

export const languages = [
  { code: "en", label: "English" },
  { code: "sw", label: "Kiswahili" },
  { code: "fr", label: "Français" },
] as const;

export const currencies = [
  { code: "KES", label: "Kenyan shilling (KES)" },
  { code: "USD", label: "US dollar (USD)" },
  { code: "EUR", label: "Euro (EUR)" },
  { code: "GBP", label: "British pound (GBP)" },
] as const;

export type Preferences = { language: string; currency: string };

export const DEFAULT_PREFERENCES: Preferences = {
  language: "en",
  currency: "KES",
};