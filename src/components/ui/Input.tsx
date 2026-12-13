import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <div className="w-full space-y-1.5">
        {label ? (
          <label
            htmlFor={inputId}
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
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={cn(
            "block h-12 w-full rounded-xl border bg-white px-4 text-sm font-medium text-obsidian placeholder:font-normal placeholder:text-muted/80 transition-colors",
            error
              ? "border-red-600 focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
              : "border-border-strong hover:border-obsidian/45 focus:border-obsidian focus:ring-2 focus:ring-teal/20",
            "focus:outline-none disabled:cursor-not-allowed disabled:bg-tint disabled:opacity-60",
            className
          )}
          {...props}
        />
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
Input.displayName = "Input";
