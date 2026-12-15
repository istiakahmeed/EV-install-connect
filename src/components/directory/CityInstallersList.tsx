"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type {
  BusinessSegment,
  InstallerRecord,
  ServiceCategorySlug,
} from "@/types/installer";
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
  currentPage,
  totalPages,
  selectedService,
  selectedSegment,
}: {
  citySlug: string;
  cityName: string;
  installers: InstallerRecord[];
  total: number;
  currentPage: number;
  totalPages: number;
  selectedService: ServiceCategorySlug | "";
  selectedSegment: BusinessSegment | "";
}) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  function navigate(next: {
    service?: ServiceCategorySlug | "";
    segment?: BusinessSegment | "";
    page?: number;
  }) {
    const svc = next.service !== undefined ? next.service : selectedService;
    const seg = next.segment !== undefined ? next.segment : selectedSegment;
    const pg = next.page !== undefined ? next.page : 1;

    const params = new URLSearchParams();
    if (svc) params.set("service", svc);
    if (seg) params.set("segment", seg);
    if (pg > 1) params.set("page", String(pg));

    const qs = params.toString();
    startTransition(() => {
      router.push(
        qs
          ? `/ev-charger-installers/${citySlug}?${qs}`
          : `/ev-charger-installers/${citySlug}`
      );
    });
  }

  const hasFilters = Boolean(selectedService || selectedSegment);

  if (total === 0 && !hasFilters) {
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

  const pageSize = 12;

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
            onClick={() => navigate({ service: "", page: 1 })}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
              selectedService === ""
                ? "border-obsidian bg-obsidian text-aqua"
                : "border-border bg-canvas text-obsidian hover:bg-mint/45"
            )}
          >
            All services
          </button>
          {SERVICE_CATEGORIES.slice(0, 4).map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() =>
                navigate({
                  service: selectedService === s.slug ? "" : s.slug,
                  page: 1,
                })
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
              onClick={() => navigate({ segment: opt.value, page: 1 })}
              className={cn(
                "rounded-full px-3 py-1 font-bold transition-colors cursor-pointer",
                selectedSegment === opt.value
                  ? "bg-obsidian text-aqua"
                  : "text-muted hover:text-obsidian"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {installers.length === 0 ? (
        <EmptyState
          title={`No ${cityName} listings match that filter`}
          description="Clear the local filter to see all installers covering this city."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ service: "", segment: "", page: 1 })}
            >
              Reset local filters
            </Button>
          }
        />
      ) : (
        <div
          className={cn(
            "space-y-6 transition-opacity",
            isPending && "opacity-60"
          )}
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {installers.map((installer) => (
              <InstallerCard key={installer.id} installer={installer} />
            ))}
          </div>

          {totalPages > 1 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-3.5 text-xs">
              <span className="font-medium text-muted tabular-nums">
                Showing {(currentPage - 1) * pageSize + 1}&ndash;
                {Math.min(currentPage * pageSize, total)} of{" "}
                {total.toLocaleString("en-GB")} installers in {cityName}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1 || isPending}
                  onClick={() => navigate({ page: Math.max(1, currentPage - 1) })}
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-border bg-canvas px-3 font-bold text-obsidian transition-colors hover:border-obsidian disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous
                </button>
                <span className="px-2 font-mono text-xs font-bold text-obsidian tabular-nums">
                  {currentPage} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= totalPages || isPending}
                  onClick={() =>
                    navigate({ page: Math.min(totalPages, currentPage + 1) })
                  }
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-border bg-canvas px-3 font-bold text-obsidian transition-colors hover:border-obsidian disabled:opacity-40 cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
