"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type AuthFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  minLength?: number;
  defaultValue?: string;
  hint?: string;
  errors?: string[];
};

export const AuthField = ({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  minLength,
  defaultValue,
  hint,
  errors,
}: AuthFieldProps) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const hasErrors = !!errors?.length;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-800">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={name}
          type={isPassword && visible ? "text" : type}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          defaultValue={defaultValue}
          aria-invalid={hasErrors}
          className={`w-full rounded-xl border border-ink-300 bg-surface px-3.5 py-2.5 text-ink-800 outline-none ring-brand-300 placeholder:text-ink-400 focus:ring-2 ${
            isPassword ? "pr-11" : ""
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-500 hover:text-ink-800"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>

      {hint && !hasErrors && <p className="mt-1 text-xs text-ink-500">{hint}</p>}

      {hasErrors && (
        <ul role="alert" className="mt-1 space-y-0.5 text-sm text-red-500">
          {errors!.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
    </div>
  );
};