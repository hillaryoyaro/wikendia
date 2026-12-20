
import type { ReactNode } from "react";
import { X } from "lucide-react";

type FieldShellProps = {
  open: boolean;
};

export const searchFieldClass = ({ open }: FieldShellProps) =>
  `flex w-full min-w-0 items-center justify-between rounded-2xl px-5 py-2.5 text-left transition max-md:border max-md:border-ink-200 md:rounded-full ${
    open
      ? "bg-surface shadow-lg ring-1 ring-ink-200"
      : "hover:bg-ink-100"
  }`;

export const SearchFieldTitle = ({
  children,
}: {
  children: ReactNode;
}) => (
  <span className="text-xs font-semibold text-ink-900">
    {children}
  </span>
);

type SearchItemProps = {
  title: string;
  value: string;
  filled?: boolean;
  open: boolean;
  controls: string;
  onClick: () => void;
  onClear?: () => void;
};

export function SearchItem({
  title,
  value,
  filled = false,
  open,
  controls,
  onClick,
  onClear,
}: SearchItemProps) {
  return (
    <div className={searchFieldClass({ open })}>
      {/* Main field button */}
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={controls}
        onClick={onClick}
        className="flex min-w-0 flex-1 flex-col justify-center text-left outline-none"
      >
        <SearchFieldTitle>{title}</SearchFieldTitle>

        <span
          className={`truncate text-sm ${
            filled ? "text-ink-900" : "text-ink-500"
          }`}
        >
          {value}
        </span>
      </button>

      {/* Inline clear button */}
      {filled && onClear && (
        <button
          type="button"
          aria-label={`Clear ${title.toLowerCase()} selection`}
          title={`Clear ${title.toLowerCase()}`}
          onClick={(event) => {
            event.stopPropagation();
            onClear();
          }}
          className="ml-3 flex size-7 shrink-0 items-center justify-center rounded-full text-ink-500 transition hover:bg-ink-200 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <X
            className="size-4"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}
