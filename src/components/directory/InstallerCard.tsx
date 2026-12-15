import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { VerificationBadge } from "@/components/directory/VerificationBadge";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";

export function InstallerCard({ installer }: { installer: InstallerRecord }) {
  const cleanName = installer.name.replace(" (Demo Listing)", "");

  const serviceLabels = installer.services
    .slice(0, 2)
    .map((slug) => getServiceBySlug(slug)?.shortName)
    .filter(Boolean);

  const brandLabels = installer.chargerBrands
    .slice(0, 3)
    .map((slug) => getBrandBySlug(slug)?.name)
    .filter(Boolean);

  const schemes = installer.certifications
    .slice(0, 2)
    .map((c) => c.code)
    .join(" · ");

  return (
    <article className="group flex h-full flex-col justify-between rounded-[24px] border border-border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-obsidian/30 hover:shadow-[0_22px_48px_-28px_rgba(5,25,25,0.2)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/installers/${installer.slug}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-obsidian text-sm font-bold text-aqua transition-transform group-hover:scale-[1.03]"
            aria-label={cleanName}
          >
            {installer.monogram}
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {installer.isSponsored ? (
              <span className="rounded-full bg-blush px-2.5 py-0.5 text-[11px] font-bold text-obsidian">
                Sponsored
              </span>
            ) : null}
            <VerificationBadge verification={installer.verification} compact />
          </div>
        </div>

        <h3 className="mt-5 text-xl font-bold leading-snug tracking-tight text-obsidian">
          <Link
            href={`/installers/${installer.slug}`}
            className="transition-colors hover:text-brand"
          >
            {cleanName}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>
            {installer.cityName}, {installer.region}
          </span>
          {schemes ? (
            <span className="font-bold text-obsidian">&middot; {schemes}</span>
          ) : null}
        </p>

        <p className="mt-3.5 line-clamp-2 text-sm leading-relaxed text-ink/80">
          {installer.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {brandLabels.map((brand) => (
            <span
              key={brand}
              className="rounded-full bg-mint/55 px-2.5 py-0.5 text-[11px] font-semibold text-obsidian"
            >
              {brand}
            </span>
          ))}
          {serviceLabels.map((srv) => (
            <span
              key={srv}
              className="rounded-full border border-border bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-obsidian/80"
            >
              {srv}
            </span>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted tabular-nums">
          Postcodes:{" "}
          <span className="font-semibold text-obsidian">
            {installer.postcodeAreas.slice(0, 5).join(", ")}
            {installer.postcodeAreas.length > 5
              ? ` +${installer.postcodeAreas.length - 5}`
              : ""}
          </span>
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
        <div className="flex items-center gap-1.5">
          <Link
            href={`/installers/${installer.slug}`}
            className="inline-flex h-9 items-center rounded-full border border-border-strong bg-white px-3.5 text-xs font-bold text-obsidian transition-colors hover:border-obsidian"
          >
            Profile
          </Link>
          <CompareToggleButton installer={installer} compact />
        </div>

        <Link
          href={`/request-a-quote?installer=${installer.slug}`}
          rel="nofollow"
          className="inline-flex h-9 items-center gap-1 rounded-full bg-teal px-4 text-xs font-bold text-obsidian transition-colors hover:bg-aqua"
        >
          <span>Get quote</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
