import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-obsidian text-white hover:bg-forest border border-obsidian font-semibold focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
  secondary:
    "bg-teal text-obsidian hover:bg-aqua border border-teal font-bold focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
  accent:
    "bg-aqua text-obsidian hover:bg-mint border border-aqua font-bold focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian",
  outline:
    "bg-white text-obsidian border border-border-strong hover:border-obsidian hover:bg-canvas font-semibold focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2",
  ghost:
    "bg-transparent text-ink hover:bg-tint hover:text-obsidian border border-transparent font-medium focus-visible:ring-2 focus-visible:ring-teal",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-sm gap-2",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", type = "button", ...props },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-colors duration-150",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}
