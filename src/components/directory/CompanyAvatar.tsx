"use client";

import * as React from "react";
import { cn } from "@/lib/utils/cn";

function extractDomain(websiteUrl?: string | null): string | null {
  if (!websiteUrl) return null;
  try {
    const normalized = /^https?:\/\//i.test(websiteUrl.trim())
      ? websiteUrl.trim()
      : `https://${websiteUrl.trim()}`;
    const host = new URL(normalized).hostname.replace(/^www\./i, "");
    if (!host || !host.includes(".")) return null;
    // Skip generic directory/social hosts so we only show real company logos
    const blocked = [
      "facebook.com",
      "instagram.com",
      "linkedin.com",
      "twitter.com",
      "x.com",
      "yell.com",
      "checkatrade.com",
      "trustpilot.com",
    ];
    if (blocked.some((b) => host === b || host.endsWith(`.${b}`))) return null;
    return host;
  } catch {
    return null;
  }
}

interface CompanyAvatarProps {
  name: string;
  monogram: string;
  websiteUrl?: string | null;
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-10 w-10 rounded-xl text-xs",
  md: "h-12 w-12 rounded-2xl text-sm",
  lg: "h-16 w-16 rounded-2xl text-xl",
};

const IMG_PADDING = {
  sm: "p-1.5",
  md: "p-2",
  lg: "p-2.5",
};

/**
 * Displays the company's real website logo/favicon when available from scraped
 * `websiteUrl`, gracefully falling back to a crisp brand monogram if missing
 * or low-resolution (< 24px).
 */
export function CompanyAvatar({
  name,
  monogram,
  websiteUrl,
  size = "md",
  tone = "dark",
  className,
}: CompanyAvatarProps) {
  const domain = React.useMemo(() => extractDomain(websiteUrl), [websiteUrl]);
  const [failed, setFailed] = React.useState(false);

  const showLogo = Boolean(domain) && !failed;
  const logoSrc = domain
    ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`
    : null;

  if (showLogo && logoSrc) {
    return (
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden border bg-white shadow-2xs",
          tone === "light" ? "border-white/20" : "border-border",
          SIZE_CLASSES[size],
          IMG_PADDING[size],
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt={`${name} logo`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          onLoad={(e) => {
            // Google S2 returns a 16x16 generic globe when a domain has no favicon
            if (e.currentTarget.naturalWidth < 24) {
              setFailed(true);
            }
          }}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center font-bold tracking-tight",
        tone === "light"
          ? "bg-aqua text-obsidian"
          : "bg-obsidian text-aqua",
        SIZE_CLASSES[size],
        className
      )}
      aria-hidden="true"
    >
      {monogram}
    </span>
  );
}
