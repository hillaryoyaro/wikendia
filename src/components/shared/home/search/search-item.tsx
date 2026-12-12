type FieldShellProps = { open: boolean };

// One look for every field, so the pill and the stacked mobile card stay consistent.
export const searchFieldClass = ({ open }: FieldShellProps) =>
  `flex w-full min-w-0 flex-col justify-center rounded-2xl px-5 py-2.5 text-left transition max-md:border max-md:border-ink-200 md:rounded-full ${
    open ? "bg-surface shadow-lg ring-1 ring-ink-200" : "hover:bg-ink-100"
  }`;

export const SearchFieldTitle = ({ children }: { children: React.ReactNode }) => (
  <span className="text-xs font-semibold text-ink-900">{children}</span>
);

type SearchItemProps = {
  title: string;
  value: string;
  filled?: boolean; // false renders the value as a grey placeholder
  open: boolean;
  controls: string; // id of the panel this field opens
  onClick: () => void;
};

export function SearchItem({ title, value, filled = false, open, controls, onClick }: SearchItemProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className={searchFieldClass({ open })}
    >
      <SearchFieldTitle>{title}</SearchFieldTitle>
      <span className={`truncate text-sm ${filled ? "text-ink-900" : "text-ink-500"}`}>{value}</span>
    </button>
  );
}