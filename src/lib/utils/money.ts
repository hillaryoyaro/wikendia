// The currency your stored prices are in. Your seed is USD. Set "KES" for shillings.
export const DEFAULT_CURRENCY = "USD";

const LOCALES: Record<string, string> = { KES: "en-KE", USD: "en-US" };

const formatter = (currency: string) =>
  new Intl.NumberFormat(LOCALES[currency] ?? "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

export const formatMoney = (amount: number, currency = DEFAULT_CURRENCY) =>
  formatter(currency).format(amount);

// Splits a price so the symbol can be drawn small and raised, as Amazon does: $ 320
export function formatMoneyParts(amount: number, currency = DEFAULT_CURRENCY) {
  const parts = formatter(currency).formatToParts(amount);

  return {
    symbol: parts.find((part) => part.type === "currency")?.value ?? currency,
    number: parts
      .filter((part) => part.type !== "currency" && part.type !== "literal")
      .map((part) => part.value)
      .join(""),
  };
}

// Percent off, or 0 when there is no real discount.
export function getDiscountPercent(price: number, listPrice?: number | null) {
  if (!listPrice || price <= 0 || listPrice <= price) return 0;
  return Math.round(((listPrice - price) / listPrice) * 100);
}