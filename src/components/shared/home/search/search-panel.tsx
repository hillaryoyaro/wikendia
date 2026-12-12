type Align = "start" | "center" | "end";

const ALIGN: Record<Align, string> = {
  start: "md:left-0",
  center: "md:left-1/2 md:-translate-x-1/2",
  end: "md:right-0",
};

type SearchPanelProps = {
  id: string;
  label: string;
  align?: Align;
  className?: string; // width on desktop
  children: React.ReactNode;
};

// Desktop: floats under the search bar. Mobile: opens inline under its field.
export function SearchPanel({
  id,
  label,
  align = "center",
  className = "",
  children,
}: SearchPanelProps) {
  return (
    <div
      id={id}
      role="dialog"
      aria-label={label}
      className={`mt-2 rounded-3xl border border-ink-200 bg-surface p-4 shadow-xl md:absolute md:top-full md:z-50 md:mt-3 md:p-5 ${ALIGN[align]} ${className}`}
    >
      {children}
    </div>
  );
}