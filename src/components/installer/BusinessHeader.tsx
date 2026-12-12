import { MapPin, Calendar } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { VerificationBadge } from "@/components/directory/VerificationBadge";

export function BusinessHeader({ installer }: { installer: InstallerRecord }) {
  return (
    <header className="rounded-lg border border-border bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-tint text-lg font-semibold text-forest"
            aria-hidden="true"
          >
            {installer.monogram}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {installer.isSponsored ? (
                <span className="rounded border border-border-strong bg-tint px-2 py-0.5 text-xs font-medium text-ink">
                  Sponsored
                </span>
              ) : null}
              {installer.isDemoRecord ? (
                <span className="rounded border border-border bg-canvas px-2 py-0.5 text-xs font-medium text-muted">
                  Demonstration profile
                </span>
              ) : null}
              <VerificationBadge verification={installer.verification} compact />
            </div>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-forest sm:text-3xl">
              {installer.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                {installer.cityName}, {installer.region}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-4 w-4 text-muted" aria-hidden="true" />
                Updated {formatIsoDateUk(installer.lastUpdatedAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/85">
        {installer.shortDescription}
      </p>
    </header>
  );
}
