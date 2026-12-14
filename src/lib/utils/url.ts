export type SearchParamsInput = Record<string, string | string[] | undefined>;

// Next gives string | string[] | undefined. Keep the first value, drop empties.
export function flattenParams(input: SearchParamsInput): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(input)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first) result[key] = first;
  }
  return result;
}

// Adds query values with correct encoding, skipping empty ones.
export function appendQuery(href: string, query: Record<string, string | null | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);

  const text = params.toString();
  return text ? `${href}${href.includes("?") ? "&" : "?"}${text}` : href;
}