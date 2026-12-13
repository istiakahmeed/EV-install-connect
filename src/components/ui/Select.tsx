import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className, label, hint, error, id, options, placeholder, ...props },
    ref
  ) => {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;
    const hintId = `${selectId}-hint`;

    return (
      <div className="w-full space-y-1.5">
        {label ? (
          <label
            htmlFor={selectId}
            className="block text-xs font-bold text-obsidian"
          >
            {label}
            {props.required ? (
              <span className="ml-0.5 text-teal" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
        ) : null}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            className={cn(
              "block h-12 w-full appearance-none rounded-xl border bg-white pl-4 pr-10 text-sm font-medium text-obsidian transition-colors cursor-pointer",
              error
                ? "border-red-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                : "border-border-strong hover:border-obsidian/45 focus:border-obsidian focus:ring-2 focus:ring-teal/20",
              "focus:outline-none disabled:cursor-not-allowed disabled:bg-tint disabled:opacity-60",
              className
            )}
            {...props}
          >
            {placeholder ? <option value="">{placeholder}</option> : null}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        </div>
        {hint && !error ? (
          <p id={hintId} className="text-xs text-muted">
            {hint}
          </p>
        ) : null}
        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-semibold text-red-700"
          >
            {error}
          </p>
        ) : null}
      </div>
    );
  }
);
Select.displayName = "Select";
