// Prices are stored as whole numbers in this currency. Change it if you store USD.
export const DEFAULT_CURRENCY = "KES";

export function formatMoney(amount: number, currency = DEFAULT_CURRENCY) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}