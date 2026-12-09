// Allows only same-site paths, so ?callbackUrl= can't redirect users elsewhere.
// NextAuth passes full URLs (http://localhost:3000/), so both forms are handled.
export function getSafeRedirect(
  raw: string | null | undefined,
  origin: string,
  fallback = "/"
) {
  if (!raw) return fallback;
  try {
    const url = new URL(raw, origin);
    if (url.origin !== origin) return fallback;
    return url.pathname + url.search;
  } catch {
    return fallback;
  }
}