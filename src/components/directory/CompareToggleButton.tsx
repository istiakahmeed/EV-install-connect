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
        "inline-flex items-center justify-center gap-1.5 rounded-md border text-xs font-medium transition-colors cursor-pointer",
        compact ? "px-2.5 py-1.5" : "h-9 px-3",
        selected
          ? "border-teal bg-mint/65 text-obsidian font-semibold"
          : "border-border-strong bg-white text-muted hover:border-teal hover:text-forest",
        className
      )}
    >
      {selected ? (
        <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
      ) : (
        <Scale className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{selected ? "Comparing" : "Compare"}</span>
    </button>
  );
}
