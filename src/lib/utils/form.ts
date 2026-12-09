// Reads FormData fields as strings, so Zod never sees `null`.
export function readForm<K extends string>(
  formData: FormData,
  keys: readonly K[]
): Record<K, string> {
  return Object.fromEntries(
    keys.map((key) => [key, String(formData.get(key) ?? "")])
  ) as Record<K, string>;
}