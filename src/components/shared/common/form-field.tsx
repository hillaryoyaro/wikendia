const FIELD_CLASS =
  "w-full rounded-xl border border-ink-300 bg-surface px-3.5 py-2.5 text-ink-800 outline-none ring-brand-300 placeholder:text-ink-400 focus:ring-2";

type Option = { value: string; label: string };

type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  as?: "input" | "textarea" | "select";
  type?: "text" | "number" | "url";
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  errors?: string[];
  rows?: number;
  options?: Option[];
  min?: number;
  max?: number;
  required?: boolean;
};

export const FormField = ({
  id,
  name,
  label,
  as = "input",
  type = "text",
  defaultValue,
  placeholder,
  hint,
  errors,
  rows = 5,
  options = [],
  min,
  max,
  required = true,
}: FormFieldProps) => {
  const hasErrors = !!errors?.length;
  const shared = { id, name, required, defaultValue, "aria-invalid": hasErrors, className: FIELD_CLASS };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-800">
        {label}
      </label>

      {as === "textarea" ? (
        <textarea {...shared} rows={rows} placeholder={placeholder} />
      ) : as === "select" ? (
        <select {...shared}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...shared}
          type={type}
          placeholder={placeholder}
          min={min}
          max={max}
          inputMode={type === "number" ? "numeric" : undefined}
        />
      )}

      {hasErrors ? (
        <ul role="alert" className="mt-1 space-y-0.5 text-sm text-red-500">
          {errors!.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : hint ? (
        <p className="mt-1 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
};