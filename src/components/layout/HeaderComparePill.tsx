"use client";

import Link from "next/link";
import { Scale } from "lucide-react";
import { useCompare } from "@/components/directory/CompareProvider";

export function HeaderComparePill() {
  const { items, compareHref } = useCompare();

  if (items.length === 0) {
    return null;
  }

  return (
    <Link
      href={compareHref}
      className="inline-flex h-8 items-center gap-1.5 rounded-full border border-teal/40 bg-mint/60 px-3 text-xs font-bold text-obsidian transition-colors hover:bg-mint"
      aria-label={`Compare ${items.length} selected installers side by side`}
    >
      <Scale className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
      <span>Compare</span>
      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-obsidian px-1 text-[10px] font-bold text-aqua tabular-nums">
        {items.length}
      </span>
    </Link>
  );
}
