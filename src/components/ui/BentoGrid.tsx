import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-6 lg:auto-rows-[minmax(14.5rem,auto)]",
        className
      )}
    >
      {children}
    </div>
  );
}
