import Link from "next/link";
import { MapPin, Calendar } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { VerificationBadge } from "@/components/directory/VerificationBadge";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";
import { ButtonLink } from "@/components/ui/Button";

export function InstallerCard({ installer }: { installer: InstallerRecord }) {
  const serviceLabels = installer.services
    .slice(0, 3)
    .map((slug) => getServiceBySlug(slug)?.shortName)
    .filter(Boolean);

  const brandLabels = installer.chargerBrands
    .slice(0, 4)
    .map((slug) => getBrandBySlug(slug)?.name)
    .filter(Boolean);

  const averageRating =
    installer.reviews.length > 0
      ? (
          installer.reviews.reduce((sum, r) => sum + r.rating, 0) /
          installer.reviews.length
        ).toFixed(1)
      : null;

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-white p-6 transition-colors duration-150 hover:border-teal">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-mint bg-tint text-sm font-semibold text-forest"
              aria-hidden="true"
            >
              {installer.monogram}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {installer.isSponsored ? (
                  <span className="rounded-md border border-border-strong bg-blush px-2 py-0.5 text-[11px] font-medium text-forest">
                    Sponsored
                  </span>
                ) : null}
                {installer.isDemoRecord ? (
                  <span className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted">
                    Demo record
                  </span>
                ) : null}
              </div>
              <h3 className="mt-1 text-base font-semibold leading-snug text-forest">
                <Link
                  href={`/installers/${installer.slug}`}
                  className="hover:text-brand transition-colors"
                >
                  {installer.name}
                </Link>
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                <span>
                  {installer.cityName}, {installer.region}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <VerificationBadge verification={installer.verification} compact />
          {installer.segments.map((segment) => (
            <span
              key={segment}
              className="rounded-full border border-border bg-canvas px-2.5 py-0.5 text-xs text-muted capitalize"
            >
              {segment}
            </span>
          ))}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink/80">
          {installer.shortDescription}
        </p>

        <dl className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-muted">Services</dt>
            <dd className="text-right font-medium text-ink">
              {serviceLabels.join(", ")}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-muted">Charger brands</dt>
            <dd className="text-right text-ink">{brandLabels.join(", ")}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-muted">Coverage</dt>
            <dd className="text-right text-ink">
              {installer.serviceAreas.slice(0, 3).join(", ")}
              {installer.serviceAreas.length > 3
                ? ` +${installer.serviceAreas.length - 3} more`
                : ""}
            </dd>
          </div>
          {averageRating ? (
            <div className="flex items-baseline justify-between gap-3">
              <dt className="shrink-0 text-muted">Verified reviews</dt>
              <dd className="text-right font-medium text-forest tabular-nums">
                {averageRating} / 5 ({installer.reviews.length})
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <div className="mb-3.5 flex items-center justify-between gap-2 text-xs text-muted tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
            <span>
              {installer.verification.lastVerifiedAt
                ? `Last checked ${formatIsoDateUk(installer.verification.lastVerifiedAt)}`
                : `Updated ${formatIsoDateUk(installer.lastUpdatedAt)}`}
            </span>
          </span>
          <CompareToggleButton installer={installer} compact />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <ButtonLink
            href={`/installers/${installer.slug}`}
            variant="outline"
            size="sm"
            className="w-full"
          >
            View profile
          </ButtonLink>
          <ButtonLink
            href={`/request-a-quote?installer=${installer.slug}`}
            variant="primary"
            size="sm"
            className="w-full"
          >
            Request quote
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
