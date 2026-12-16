import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Globe,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { CompanyAvatar } from "@/components/directory/CompanyAvatar";
import { formatIsoDateUk } from "@/lib/utils/postcode";

export function BusinessHeader({ installer }: { installer: InstallerRecord }) {
  const verified = installer.verification.certificationIndependentlyVerified;
  const auditChecks = [
    installer.verification.companyClaimed,
    installer.verification.companyRegistrationChecked,
    installer.verification.certificationIndependentlyVerified,
    installer.verification.contactDetailsConfirmed,
  ].filter(Boolean).length;

  const schemesList = installer.certifications.map((c) => c.code);
  const cleanDomain = (() => {
    if (!installer.contact.websiteUrl) return null;
    try {
      const normalized = /^https?:\/\//i.test(installer.contact.websiteUrl)
        ? installer.contact.websiteUrl
        : `https://${installer.contact.websiteUrl}`;
      return new URL(normalized).hostname.replace(/^www\./i, "");
    } catch {
      return null;
    }
  })();

  return (
    <header className="overflow-hidden rounded-[24px] bg-obsidian p-5 text-white sm:rounded-[28px] sm:p-8 lg:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <CompanyAvatar
            name={installer.name}
            monogram={installer.monogram}
            websiteUrl={installer.contact.websiteUrl}
            email={installer.contact.emailDisplay}
            size="lg"
            tone="light"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {installer.isSponsored ? (
                <span className="rounded-full bg-blush px-3 py-1 font-bold text-obsidian">
                  Sponsored
                </span>
              ) : null}
              {installer.isDemoRecord ? (
                <span className="rounded-full bg-white/12 px-3 py-1 font-semibold text-white/85">
                  Demonstration profile
                </span>
              ) : null}
              {verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-mint px-3 py-1 font-bold text-obsidian">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Scheme verified
                </span>
              ) : (
                <span className="rounded-full bg-blush px-3 py-1 font-bold text-obsidian">
                  Verification pending
                </span>
              )}
              {cleanDomain ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white/85">
                  <Globe className="h-3 w-3 text-aqua" aria-hidden="true" />
                  {cleanDomain}
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 break-words text-2xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
              {installer.name}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-white/75 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-aqua" aria-hidden="true" />
                {installer.cityName}, {installer.region}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-4 w-4 text-aqua" aria-hidden="true" />
                Updated {formatIsoDateUk(installer.lastUpdatedAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Direct Quick Actions */}
        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
          {installer.contact.phoneDisplay ? (
            <a
              href={`tel:${installer.contact.phoneDisplay.replace(/[^0-9+]/g, "")}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <Phone className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              <span className="tabular-nums">{installer.contact.phoneDisplay}</span>
            </a>
          ) : null}
          {installer.contact.websiteUrl ? (
            <a
              href={installer.contact.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <Globe className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              <span>Website</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <Link
            href={`/request-a-quote?installer=${installer.slug}`}
            rel="nofollow"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-aqua px-4 text-xs font-bold text-obsidian transition-colors hover:bg-mint"
          >
            <span>Get quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <p className="mt-6 max-w-3xl border-t border-white/12 pt-5 text-sm leading-relaxed text-white/80 sm:text-base">
        {installer.shortDescription}
      </p>

      {/* At-a-Glance Scraped Profile Snapshot */}
      <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-white/12 pt-5 sm:grid-cols-4">
        <div className="rounded-xl bg-white/[0.06] px-3.5 py-2.5">
          <dt className="text-[11px] font-medium text-white/60">Coverage</dt>
          <dd className="mt-0.5 text-sm font-bold text-white tabular-nums">
            {installer.postcodeAreas.length}{" "}
            {installer.postcodeAreas.length === 1 ? "postcode" : "postcodes"}
          </dd>
        </div>
        <div className="rounded-xl bg-white/[0.06] px-3.5 py-2.5">
          <dt className="text-[11px] font-medium text-white/60">Schemes</dt>
          <dd className="mt-0.5 truncate text-sm font-bold text-white">
            {schemesList.length > 0 ? schemesList.slice(0, 3).join(" · ") : "Pending"}
          </dd>
        </div>
        <div className="rounded-xl bg-white/[0.06] px-3.5 py-2.5">
          <dt className="text-[11px] font-medium text-white/60">Sectors</dt>
          <dd className="mt-0.5 truncate text-sm font-bold capitalize text-white">
            {installer.segments.join(" & ")}
          </dd>
        </div>
        <div className="rounded-xl bg-white/[0.06] px-3.5 py-2.5">
          <dt className="text-[11px] font-medium text-white/60">Profile Audit</dt>
          <dd className="mt-0.5 text-sm font-bold text-aqua tabular-nums">
            {auditChecks} / 4 checks
          </dd>
        </div>
      </dl>
    </header>
  );
}
