import * as React from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Custom geometric EVInstallConnect brand mark:
 * Precision-engineered EV charge socket + dual connector pins + power conduit.
 */
export function BrandMark({
  className = "h-8 w-8",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const isDark = variant === "dark";
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        width="64"
        height="64"
        rx="16"
        fill={isDark ? "#051919" : "#56DFCF"}
      />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="13"
        stroke={isDark ? "#56DFCF" : "#051919"}
        strokeOpacity={isDark ? "0.28" : "0.18"}
        strokeWidth="2"
      />
      {/* Type-2 EV Socket Shield Arc */}
      <path
        d="M17 24C17 17.9249 21.9249 13 28 13H36C42.0751 13 47 17.9249 47 24V31C47 40.3888 39.8 48.2 32 51C24.2 48.2 17 40.3888 17 31V24Z"
        stroke={isDark ? "#ADEED9" : "#051919"}
        strokeOpacity={isDark ? "0.45" : "0.28"}
        strokeWidth="2.5"
      />
      {/* Dual Connector Contact Pins */}
      <circle cx="24" cy="22" r="2.6" fill={isDark ? "#ADEED9" : "#051919"} />
      <circle cx="40" cy="22" r="2.6" fill={isDark ? "#ADEED9" : "#051919"} />
      {/* Precision Charge Conduit Bolt */}
      <path
        d="M34.8 18.5L23.5 33.8H31.8L29.2 45.5L40.5 30.2H32.2L34.8 18.5Z"
        fill={isDark ? "#56DFCF" : "#051919"}
      />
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
    <span className="inline-flex items-center gap-2.5">
      <BrandMark
        className={size === "sm" ? "h-7 w-7" : "h-8 w-8"}
        variant={dark ? "light" : "dark"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-[family-name:var(--font-display)] font-bold tracking-[-0.03em]",
            size === "sm" ? "text-sm" : "text-base",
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
