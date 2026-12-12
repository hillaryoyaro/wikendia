"use client";

type ToggleRowProps = {
  id: string;
  title: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleRow({ id, title, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between py-3">
      <label htmlFor={id} className="cursor-pointer font-medium text-ink-900">
        {title}
      </label>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
          checked ? "bg-brand-500" : "bg-ink-300"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  );
}