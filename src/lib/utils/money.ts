// The currency your stored prices are in. Your seed is USD. Set "KES" for shillings.
export const DEFAULT_CURRENCY = "USD";

const LOCALES: Record<string, string> = { KES: "en-KE", USD: "en-US" };

export function formatMoney(amount: number, currency = DEFAULT_CURRENCY) {
  return new Intl.NumberFormat(LOCALES[currency] ?? "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Percent off, or 0 when there is no real discount.
export function getDiscountPercent(price: number, listPrice?: number | null) {
  if (!listPrice || price <= 0 || listPrice <= price) return 0;
  return Math.round(((listPrice - price) / listPrice) * 100);
}