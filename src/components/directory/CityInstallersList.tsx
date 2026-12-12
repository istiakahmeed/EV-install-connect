"use client";

import * as React from "react";
import type { InstallerRecord, ServiceCategorySlug } from "@/types/installer";
import { SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { InstallerCard } from "@/components/directory/InstallerCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function CityInstallersList({
  cityName,
  installers,
}: {
  cityName: string;
  installers: InstallerRecord[];
}) {
  const [selectedService, setSelectedService] = React.useState<
    ServiceCategorySlug | ""
  >("");
  const [segment, setSegment] = React.useState<"" | "residential" | "commercial">("");

  const availableServices = React.useMemo(() => {
    const present = new Set(installers.flatMap((i) => i.services));
    return SERVICE_CATEGORIES.filter((s) => present.has(s.slug));
  }, [installers]);

  const filtered = React.useMemo(() => {
    return installers.filter((item) => {
      if (selectedService && !item.services.includes(selectedService)) {
        return false;
      }
      if (segment && !item.segments.includes(segment)) {
        return false;
      }
      return true;
    });
  }, [installers, selectedService, segment]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={`Filter ${cityName} installers by service`}>
          <button
            type="button"
            onClick={() => setSelectedService("")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              selectedService === ""
                ? "border-forest bg-forest text-white"
                : "border-border bg-canvas text-ink hover:border-forest/40"
            )}
          >
            All services
          </button>
          {availableServices.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() =>
                setSelectedService(selectedService === s.slug ? "" : s.slug)
              }
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                selectedService === s.slug
                  ? "border-forest bg-forest text-white"
                  : "border-border bg-canvas text-ink hover:border-forest/40"
              )}
            >
              {s.shortName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="city-segment-select" className="sr-only">
            Filter by customer type
          </label>
          <select
            id="city-segment-select"
            value={segment}
            onChange={(e) =>
              setSegment(e.target.value as "" | "residential" | "commercial")
            }
            className="h-9 rounded-md border border-border-strong bg-white px-2.5 text-xs text-ink focus:border-brand focus:outline-none"
          >
            <option value="">All customer types</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={`No ${cityName} listings match that filter`}
          description="Clear the local filter to see all installers covering this city."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedService("");
                setSegment("");
              }}
            >
              Clear local filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((installer) => (
            <InstallerCard key={installer.id} installer={installer} />
          ))}
        </div>
      )}
    </div>
  );
}
