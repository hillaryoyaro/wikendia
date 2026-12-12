import { Search } from "lucide-react";

export function SearchButton({ expanded }: { expanded: boolean }) {
  return (
    <button
      type="submit"
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 font-semibold text-white transition hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 md:w-auto ${
        expanded ? "md:px-5" : "md:px-3.5"
      }`}
    >
      <Search className="h-5 w-5" aria-hidden="true" />
      <span className={expanded ? "" : "md:sr-only"}>Search</span>
    </button>
  );
}