"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InstallerRecord, ServiceCategorySlug } from "@/types/installer";
import { SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { InstallerCard } from "@/components/directory/InstallerCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

export function CityInstallersList({
  citySlug,
  cityName,
  installers,
  total,
}: {
  citySlug: string;
  cityName: string;
  installers: InstallerRecord[];
  total: number;
}) {
  const [selectedService, setSelectedService] = React.useState<
    ServiceCategorySlug | ""
  >("");
  const [segment, setSegment] = React.useState<"" | "residential" | "commercial">(
    ""
  );
  const [visibleCount, setVisibleCount] = React.useState(12);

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

  if (total === 0) {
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
            <ButtonLink
              href="/for-installers#register"
              variant="outline"
              size="sm"
            >
              List your business
            </ButtonLink>
          </div>
        }
      />
    );
  }

  const visible = filtered.slice(0, visibleCount);
  const hasMorePreview = filtered.length > visible.length;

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
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              selectedService === ""
                ? "border-obsidian bg-obsidian text-aqua"
                : "border-border bg-canvas text-obsidian hover:bg-mint/45"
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
                "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                selectedService === s.slug
                  ? "border-obsidian bg-obsidian text-aqua"
                  : "border-border bg-canvas text-obsidian hover:bg-mint/45"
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
          description="Clear the local filter or browse the full searchable directory for this city."
          action={
            <div className="flex flex-wrap justify-center gap-2.5">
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
              <ButtonLink
                href={`/installers?city=${citySlug}`}
                variant="primary"
                size="sm"
              >
                Search all {total.toLocaleString("en-GB")} {cityName} pros
              </ButtonLink>
            </div>
          }
        />
      ) : (
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((installer) => (
              <InstallerCard key={installer.id} installer={installer} />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-4 text-xs">
            <span className="font-medium text-muted tabular-nums">
              Showing {visible.length} of {total.toLocaleString("en-GB")}{" "}
              contractors in {cityName}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {hasMorePreview ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + 12)}
                  className="inline-flex h-9 items-center rounded-full border border-border bg-canvas px-4 font-bold text-obsidian transition-colors hover:border-obsidian cursor-pointer"
                >
                  Show more in {cityName}
                </button>
              ) : null}
              {total > visible.length ? (
                <Link
                  href={`/installers?city=${citySlug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-obsidian px-4 font-bold text-aqua transition-colors hover:bg-forest"
                >
                  <span>
                    Search all {total.toLocaleString("en-GB")} {cityName}{" "}
                    installers
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
