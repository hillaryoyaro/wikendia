import { CODE_LENGTH } from "../constants";

// Uppercases and removes spaces, dashes and anything that isn't A-Z or 0-9.
export const normalizeCode = (value: string) =>
  value.toUpperCase().replace(/[^A-Z0-9]/g, "");

// For the input box: normalize, then cap the length (so pasting "k7m-2qx" works).
export const sanitizeCodeInput = (value: string) =>
  normalizeCode(value).slice(0, CODE_LENGTH);