export type HomeSearchParams = Partial<
  Record<
    "location" | "guests" | "adults" | "children" | "infants" | "checkIn" | "checkOut",
    string
  >
>;

const formatDay = (value?: string) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

export function summarizeSearch(search: HomeSearchParams) {
  const checkIn = formatDay(search.checkIn);
  const checkOut = formatDay(search.checkOut);
  const guests = Number(search.guests);

  return {
    where: search.location?.trim() || "Anywhere",
    when: checkIn && checkOut ? `${checkIn} – ${checkOut}` : "Any week",
    who:
      Number.isFinite(guests) && guests > 0
        ? `${guests} ${guests === 1 ? "guest" : "guests"}`
        : "Add guests",
  };
}