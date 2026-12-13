"use client";

import { Check, Scale } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { useCompare } from "@/components/directory/CompareProvider";
import { cn } from "@/lib/utils/cn";

export function CompareToggleButton({
  installer,
  compact = false,
  className,
}: {
  installer: InstallerRecord;
  compact?: boolean;
  className?: string;
}) {
  const { isSelected, toggleInstaller } = useCompare();
  const selected = isSelected(installer.id);

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => toggleInstaller(installer)}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer",
        compact ? "px-3 py-1.5" : "h-10 px-4",
        selected
          ? "border-obsidian bg-mint text-obsidian font-bold"
          : "border-border-strong bg-white text-obsidian/80 hover:border-obsidian hover:text-obsidian",
        className
      )}
    >
      {selected ? (
        <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
      ) : (
        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{selected ? "Comparing" : "Compare"}</span>
    </button>
  );
}
