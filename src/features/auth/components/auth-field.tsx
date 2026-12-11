"use client";

import type { HTMLAttributes } from "react";

type AuthFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email";
  autoComplete?: string;
  placeholder?: string;
  maxLength?: number;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  autoFocus?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  spellCheck?: boolean;
  defaultValue?: string;
  prefix?: string;
  sanitize?: (value: string) => string; // rewrites the value as the user types or pastes
  inputClassName?: string;
  hint?: string;
  success?: string;
  errors?: string[];
  onValueChange?: (value: string) => void;
};

export const AuthField = ({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  maxLength,
  inputMode,
  autoFocus,
  autoCapitalize,
  spellCheck,
  defaultValue,
  prefix,
  sanitize,
  inputClassName = "",
  hint,
  success,
  errors,
  onValueChange,
}: AuthFieldProps) => {
  const hasErrors = !!errors?.length;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-800">
        {label}
      </label>

      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-ink-500">
            {prefix}
          </span>
        )}

        <input
          id={id}
          name={name}
          type={type}
          required
          maxLength={maxLength}
          inputMode={inputMode}
          autoFocus={autoFocus}
          autoCapitalize={autoCapitalize}
          spellCheck={spellCheck}
          autoComplete={autoComplete}
          placeholder={placeholder}
          defaultValue={defaultValue}
          aria-invalid={hasErrors}
          onInput={
            sanitize
              ? (event) => {
                  event.currentTarget.value = sanitize(event.currentTarget.value);
                }
              : undefined
          }
          onChange={onValueChange ? (event) => onValueChange(event.target.value) : undefined}
          className={`w-full rounded-xl border border-ink-300 bg-surface px-3.5 py-2.5 text-ink-800 outline-none ring-brand-300 placeholder:text-ink-400 focus:ring-2 ${
            prefix ? "pl-8" : ""
          } ${inputClassName}`}
        />
      </div>

      {hasErrors ? (
        <ul role="alert" className="mt-1 space-y-0.5 text-sm text-red-500">
          {errors!.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      ) : success ? (
        <p className="mt-1 text-sm text-green-700">{success}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
};