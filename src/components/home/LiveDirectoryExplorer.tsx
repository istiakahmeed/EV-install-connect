"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";
import { cn } from "@/lib/utils/cn";

export interface ExplorerCityOption {
  slug: string;
  name: string;
  dnoName: string;
  count: number;
}

interface LiveDirectoryExplorerProps {
  installers: InstallerRecord[];
  cities: ExplorerCityOption[];
}

export function LiveDirectoryExplorer({
  installers,
  cities,
}: LiveDirectoryExplorerProps) {
  const [activeCity, setActiveCity] = React.useState<string>("all");
  const [segment, setSegment] = React.useState<
    "all" | "residential" | "commercial"
  >("all");
  const [verifiedOnly, setVerifiedOnly] = React.useState<boolean>(false);

  const filtered = React.useMemo(() => {
    return installers.filter((item) => {
      if (activeCity !== "all" && item.citySlug !== activeCity) return false;
      if (segment !== "all" && !item.segments.includes(segment)) return false;
      if (
        verifiedOnly &&
        !item.verification.certificationIndependentlyVerified
      ) {
        return false;
      }
      return true;
    });
  }, [installers, activeCity, segment, verifiedOnly]);

  const [selectedId, setSelectedId] = React.useState<string>(
    installers[0]?.id ?? ""
  );

  // Keep selection valid whenever filters change
  const activeInstaller = React.useMemo(() => {
    const found = filtered.find((i) => i.id === selectedId);
    return found ?? filtered[0] ?? null;
  }, [filtered, selectedId]);

  const activeCityInfo = React.useMemo(() => {
    if (!activeInstaller) return null;
    return cities.find((c) => c.slug === activeInstaller.citySlug) ?? null;
  }, [cities, activeInstaller]);

  return (
    <section
      aria-labelledby="explore-installers-heading"
      className="border-b border-border bg-canvas"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Top Editorial Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="explore-installers-heading"
              className="text-3xl font-bold tracking-[-0.035em] text-obsidian sm:text-4xl"
            >
              Explore local UK installers
            </h2>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-muted">
              Select a city and click any contractor to inspect their verified
              electrical schemes, DNO region, supported charger brands, and
              postcode coverage instantly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              aria-pressed={verifiedOnly}
              onClick={() => setVerifiedOnly((prev) => !prev)}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer",
                verifiedOnly
                  ? "border-teal bg-mint/70 text-obsidian"
                  : "border-border bg-white text-obsidian hover:border-teal"
              )}
            >
              <ShieldCheck
                className={cn(
                  "h-3.5 w-3.5",
                  verifiedOnly ? "text-brand" : "text-muted"
                )}
                aria-hidden="true"
              />
              Verified only
            </button>

            <div
              className="inline-flex h-10 items-center rounded-full border border-border bg-white p-1 text-xs"
              role="group"
              aria-label="Filter by customer sector"
            >
              {(["all", "residential", "commercial"] as const).map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setSegment(seg)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 font-semibold capitalize transition-colors cursor-pointer",
                    segment === seg
                      ? "bg-obsidian text-aqua"
                      : "text-muted hover:text-obsidian"
                  )}
                >
                  {seg === "all" ? "All" : seg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* City Selector Pills */}
        <div
          className="mt-7 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter installers by UK city"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCity === "all"}
            onClick={() => setActiveCity("all")}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
              activeCity === "all"
                ? "bg-obsidian text-aqua"
                : "bg-white text-obsidian ring-1 ring-border hover:bg-mint/50 hover:ring-teal"
            )}
          >
            <span>All UK</span>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                activeCity === "all"
                  ? "bg-white/15 text-white"
                  : "bg-canvas text-muted"
              )}
            >
              {installers.length}
            </span>
          </button>

          {cities.map((c) => {
            const isActive = activeCity === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCity(c.slug)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-obsidian text-aqua"
                    : "bg-white text-obsidian ring-1 ring-border hover:bg-mint/50 hover:ring-teal"
                )}
              >
                <span>{c.name}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-canvas text-muted"
                  )}
                >
                  {c.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Master-Detail Interactive Workspace */}
        {filtered.length === 0 || !activeInstaller ? (
          <div className="mt-6 rounded-[24px] border border-border bg-white px-6 py-16 text-center">
            <p className="text-base font-bold text-obsidian">
              No installers match those filters
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Reset your sector or verification filter to view all UK listings.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCity("all");
                setSegment("all");
                setVerifiedOnly(false);
              }}
              className="mt-5 rounded-full bg-obsidian px-5 py-2 text-xs font-semibold text-white hover:bg-forest transition-colors cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* LEFT RAIL (5 cols): Clean Scannable Installer List */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-white lg:col-span-5">
              <div className="flex items-center justify-between border-b border-border bg-canvas/70 px-5 py-3 text-xs">
                <span className="font-semibold text-obsidian tabular-nums">
                  {filtered.length}{" "}
                  {filtered.length === 1 ? "demo listing" : "demo listings"}
                </span>
                <span className="text-muted">Click to inspect</span>
              </div>

              <ul
                className="max-h-[480px] divide-y divide-border overflow-y-auto"
                role="listbox"
                aria-label="Matching UK EV charger installers"
              >
                {filtered.map((item) => {
                  const isSelected = item.id === activeInstaller.id;
                  const verified =
                    item.verification.certificationIndependentlyVerified;

                  return (
                    <li
                      key={item.id}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={cn(
                          "relative flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors cursor-pointer",
                          isSelected
                            ? "bg-mint/35"
                            : "bg-white hover:bg-canvas"
                        )}
                      >
                        {isSelected ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-teal"
                          />
                        ) : null}

                        <div className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors",
                              isSelected
                                ? "bg-obsidian text-aqua"
                                : "bg-canvas text-obsidian ring-1 ring-border"
                            )}
                          >
                            {item.monogram}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-obsidian">
                              {item.name.replace(" (Demo Listing)", "")}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-muted">
                              {item.cityName} &middot;{" "}
                              <span className="tabular-nums">
                                {item.postcodeAreas.slice(0, 3).join(", ")}
                              </span>
                            </p>
                          </div>
                        </div>

                        <span
                          className={cn(
                            "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                            verified
                              ? "bg-mint/70 text-obsidian"
                              : "bg-blush text-obsidian"
                          )}
                        >
                          {verified ? "Verified" : "Claimed"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-border bg-canvas/70 px-5 py-3.5">
                <Link
                  href={
                    activeCity === "all"
                      ? "/installers"
                      : `/ev-charger-installers/${activeCity}`
                  }
                  className="inline-flex w-full items-center justify-between text-xs font-bold text-obsidian hover:text-brand transition-colors"
                >
                  <span>
                    {activeCity === "all"
                      ? "Open full directory with all filters"
                      : `Open full ${cities.find((c) => c.slug === activeCity)?.name ?? ""} directory`}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-teal" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* RIGHT PANEL (7 cols): Live Architectural Installer Dossier */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-white shadow-[0_24px_60px_-34px_rgba(5,25,25,0.2)] lg:col-span-7">
              <div>
                {/* Obsidian-Teal Dossier Header */}
                <div className="bg-obsidian p-6 text-white sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua text-sm font-bold text-obsidian"
                        aria-hidden="true"
                      >
                        {activeInstaller.monogram}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-mint">
                            Demonstration record
                          </span>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium capitalize text-white/85">
                            {activeInstaller.segments.join(" & ")}
                          </span>
                        </div>
                        <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {activeInstaller.name.replace(" (Demo Listing)", "")}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/75">
                          <span className="inline-flex items-center gap-1">
                            <MapPin
                              className="h-3.5 w-3.5 text-aqua"
                              aria-hidden="true"
                            />
                            {activeInstaller.cityName}, {activeInstaller.region}
                          </span>
                          {activeCityInfo ? (
                            <span className="inline-flex items-center gap-1">
                              <Zap
                                className="h-3.5 w-3.5 text-aqua"
                                aria-hidden="true"
                              />
                              DNO: {activeCityInfo.dnoName}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-aqua">
                      {activeInstaller.verification
                        .certificationIndependentlyVerified ? (
                        <>
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          <span>Scheme verified</span>
                        </>
                      ) : (
                        <>
                          <Building2
                            className="h-4 w-4 text-blush"
                            aria-hidden="true"
                          />
                          <span className="text-blush">Verification pending</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* 4-Tier Verification Strip — makes trust model effortless to grasp */}
                <div className="grid grid-cols-2 gap-2 border-b border-border bg-canvas/70 px-6 py-4 sm:grid-cols-4 sm:px-7">
                  {[
                    {
                      label: "Company claimed",
                      ok: activeInstaller.verification.companyClaimed,
                    },
                    {
                      label: "Reg. checked",
                      ok: activeInstaller.verification.companyRegistrationChecked,
                    },
                    {
                      label: "Scheme verified",
                      ok: activeInstaller.verification
                        .certificationIndependentlyVerified,
                    },
                    {
                      label: "Contact confirmed",
                      ok: activeInstaller.verification.contactDetailsConfirmed,
                    },
                  ].map((check) => (
                    <div
                      key={check.label}
                      className={cn(
                        "flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold",
                        check.ok
                          ? "bg-mint/55 text-obsidian"
                          : "bg-blush/85 text-obsidian/70"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                          check.ok
                            ? "bg-obsidian text-aqua"
                            : "bg-white text-muted"
                        )}
                      >
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                      <span className="truncate">{check.label}</span>
                    </div>
                  ))}
                </div>

                {/* Dossier Technical Details */}
                <div className="p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-ink/85">
                    {activeInstaller.shortDescription}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-bold text-obsidian">
                        Electrical schemes listed
                      </p>
                      <ul className="mt-2.5 space-y-1.5">
                        {activeInstaller.certifications.map((cert) => (
                          <li
                            key={`${activeInstaller.id}-${cert.code}`}
                            className="flex items-center justify-between gap-2 rounded-lg border border-border bg-canvas/60 px-3 py-2 text-xs"
                          >
                            <span className="font-semibold text-obsidian">
                              {cert.code}
                            </span>
                            <span className="text-muted">
                              {cert.verificationState ===
                              "independently_verified"
                                ? "Verified"
                                : "Self-declared"}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-obsidian">
                        Services offered
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeInstaller.services.map((slug) => {
                          const s = getServiceBySlug(slug);
                          return s ? (
                            <li
                              key={slug}
                              className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-obsidian"
                            >
                              {s.shortName}
                            </li>
                          ) : null;
                        })}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-obsidian">
                        Supported UK charger brands
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeInstaller.chargerBrands.map((slug) => {
                          const b = getBrandBySlug(slug);
                          return b ? (
                            <li
                              key={slug}
                              className="rounded-full bg-mint/50 px-3 py-1 text-xs font-semibold text-obsidian"
                            >
                              {b.name}
                            </li>
                          ) : null;
                        })}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-obsidian">
                        Postcode coverage
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {activeInstaller.postcodeAreas.map((pc) => (
                          <span
                            key={pc}
                            className="rounded-md border border-border bg-canvas px-2 py-0.5 text-xs font-semibold text-obsidian tabular-nums"
                          >
                            {pc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dossier Action Dock */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-canvas/70 px-6 py-4 sm:px-7">
                <div className="flex items-center gap-1.5 text-xs text-muted tabular-nums">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {activeInstaller.verification.lastVerifiedAt
                      ? `Last verified ${formatIsoDateUk(activeInstaller.verification.lastVerifiedAt)}`
                      : `Updated ${formatIsoDateUk(activeInstaller.lastUpdatedAt)}`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <CompareToggleButton
                    installer={activeInstaller}
                    compact
                    className="rounded-full px-3.5 py-2"
                  />
                  <Link
                    href={`/installers/${activeInstaller.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-white px-4 py-2 text-xs font-semibold text-obsidian hover:border-teal transition-colors"
                  >
                    Full profile
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/request-a-quote?installer=${activeInstaller.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
                  >
                    Request quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
