"use client";

import * as React from "react";
import type { InstallerRecord, ServiceCategorySlug } from "@/types/installer";
import { SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { InstallerCard } from "@/components/directory/InstallerCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button, ButtonLink } from "@/components/ui/Button";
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
  const [segment, setSegment] = React.useState<"" | "residential" | "commercial">(
    ""
  );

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

  if (installers.length === 0) {
    return (
      <EmptyState
        title={`Onboarding local EV charger installers in ${cityName}`}
        description={`We are currently verifying electrical contractors covering ${cityName}. Request a quote and our team will check coverage for your postcode, or list your UK electrical business for free.`}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink
              href={`/request-a-quote?notes=${encodeURIComponent(`City hub enquiry: ${cityName}.`)}`}
              variant="primary"
              size="sm"
            >
              Request {cityName} quotes
            </ButtonLink>
            <ButtonLink href="/for-installers#register" variant="outline" size="sm">
              List your business
            </ButtonLink>
          </div>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-[22px] border border-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={`Filter ${cityName} installers by service`}
        >
          <button
            type="button"
            onClick={() => setSelectedService("")}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              selectedService === ""
                ? "bg-obsidian text-aqua"
                : "bg-canvas text-obsidian ring-1 ring-border hover:bg-mint/45"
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
                "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                selectedService === s.slug
                  ? "bg-obsidian text-aqua"
                  : "bg-canvas text-obsidian ring-1 ring-border hover:bg-mint/45"
              )}
            >
              {s.shortName}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center rounded-full border border-border bg-canvas p-1 text-xs">
          {(
            [
              { value: "", label: "All" },
              { value: "residential", label: "Home" },
              { value: "commercial", label: "Commercial" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setSegment(opt.value)}
              className={cn(
                "rounded-full px-3 py-1 font-bold transition-colors cursor-pointer",
                segment === opt.value
                  ? "bg-obsidian text-aqua"
                  : "text-muted hover:text-obsidian"
              )}
            >
              {opt.label}
            </button>
          ))}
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
              Reset local filters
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
