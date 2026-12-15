import * as React from "react";
import { cn } from "@/lib/utils/cn";

/**
 * EVInstallConnect Kinetic Grid brand mark:
 * Three crisp slanted energy bars forming a dynamic sculptural "E" — pure floating geometry, no container box.
 */
export function BrandMark({
  className = "h-8 w-8",
  variant = "dark",
}: {
  className?: string;
  /** "dark" = dark obsidian bars for light surfaces; "light" = white/aqua bars for dark surfaces */
  variant?: "dark" | "light";
}) {
  const isOnDark = variant === "light";
  const primary = isOnDark ? "#FFFFFF" : "#051919";
  const accent = isOnDark ? "#56DFCF" : "#0ABAB5";

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M10.5 7H34L30.5 13.5H7L10.5 7Z" fill={primary} />
      <path d="M13 16.75H36L32.5 23.25H9.5L13 16.75Z" fill={accent} />
      <path d="M7.5 26.5H29L25.5 33H4L7.5 26.5Z" fill={primary} />
    </svg>
  );
}

export function BrandWordmark({
  dark = false,
  size = "md",
  subtitle,
}: {
  dark?: boolean;
  size?: "sm" | "md";
  subtitle?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <BrandMark
        className={size === "sm" ? "h-6 w-6" : "h-7 w-7"}
        variant={dark ? "light" : "dark"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em]",
            size === "sm" ? "text-[15px]" : "text-[17px]",
            dark ? "text-white" : "text-obsidian"
          )}
        >
          EVInstall
          <span className={dark ? "text-aqua" : "text-brand"}>Connect</span>
        </span>
        {subtitle ? (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold tracking-wide",
              dark ? "text-mint/75" : "text-muted"
            )}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
