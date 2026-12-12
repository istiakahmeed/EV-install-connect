"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark";
  children: React.ReactNode;
}

/**
 * Aceternity-inspired mouse-tracking spotlight card.
 * Uses pure CSS radial gradient positioning for 60fps zero-re-render hover glow.
 */
export function SpotlightCard({
  variant = "light",
  className,
  children,
  ...props
}: SpotlightCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border transition-colors duration-200",
        variant === "dark"
          ? "border-white/10 bg-[#082222]/90 hover:border-aqua/40"
          : "border-border bg-white hover:border-teal/55 shadow-[0_1px_2px_rgba(7,46,45,0.04)]",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            variant === "dark"
              ? "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(86, 223, 207, 0.14), transparent 65%)"
              : "radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(10, 186, 181, 0.10), transparent 65%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
