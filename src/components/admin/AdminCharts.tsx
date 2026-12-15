"use client";

import * as React from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Filter,
  Globe,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type {
  AdminInstaller,
  AdminRegistration,
  AdminSection,
  OverviewPayload,
} from "@/components/admin/types";

interface CityBarDatum {
  city: string;
  slug: string;
  verifiedLive: number;
  unverifiedLive: number;
  pending: number;
  total: number;
}

interface SchemeSlice {
  code: string;
  label: string;
  count: number;
  color: string;
  textColor: string;
}

const SCHEME_PALETTE: Record<string, { label: string; color: string; textColor: string }> = {
  NICEIC: { label: "NICEIC", color: "#051919", textColor: "#FFFFFF" },
  NAPIT: { label: "NAPIT", color: "#0ABAB5", textColor: "#051919" },
  ECA: { label: "ECA", color: "#072E2D", textColor: "#ADEED9" },
  SELECT: { label: "SELECT", color: "#56DFCF", textColor: "#051919" },
  OTHER: { label: "Other / Andersen / EVCC", color: "#ADEED9", textColor: "#051919" },
  NONE: { label: "Not declared", color: "#DCEAE6", textColor: "#051919" },
};

function Sparkline({
  values,
  color = "#0ABAB5",
}: {
  values: number[];
  color?: string;
}) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = Math.max(max - min, 1);
  const w = 72;
  const h = 24;
  const points = values
    .map((v, i) => {
      const x = values.length === 1 ? w : (i / (values.length - 1)) * w;
      const y = h - 3 - ((v - min) / range) * (h - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AdminAnalyticsOverview({
  data,
  selectedCity,
  onSelectCity,
  onNavigate,
  onFilterScheme,
}: {
  data: OverviewPayload;
  selectedCity: string;
  onSelectCity: (cityName: string) => void;
  onNavigate: (section: AdminSection) => void;
  onFilterScheme: (scheme: string) => void;
}) {
  const [showAllCities, setShowAllCities] = React.useState(false);
  const [hoveredCity, setHoveredCity] = React.useState<CityBarDatum | null>(null);
  const [hoveredScheme, setHoveredScheme] = React.useState<string | null>(null);

  const liveInstallers = React.useMemo(
    () => data.installers.filter((i) => !i.isDemoRecord),
    [data.installers]
  );

  const pendingRegistrations = React.useMemo(
    () => data.registrations.filter((r) => r.status === "pending"),
    [data.registrations]
  );

  // Build city coverage stacked bars across all 25 UK cities
  const cityBars = React.useMemo<CityBarDatum[]>(() => {
    const map = new Map<string, CityBarDatum>();
    for (const c of data.cities) {
      map.set(c.name.toLowerCase(), {
        city: c.name,
        slug: c.slug,
        verifiedLive: 0,
        unverifiedLive: 0,
        pending: 0,
        total: 0,
      });
    }
    for (const inst of liveInstallers) {
      const key = inst.cityName.toLowerCase();
      const entry =
        map.get(key) ??
        (() => {
          const created: CityBarDatum = {
            city: inst.cityName,
            slug: inst.citySlug,
            verifiedLive: 0,
            unverifiedLive: 0,
            pending: 0,
            total: 0,
          };
          map.set(key, created);
          return created;
        })();
      if (inst.certificationIndependentlyVerified) {
        entry.verifiedLive += 1;
      } else {
        entry.unverifiedLive += 1;
      }
      entry.total += 1;
    }
    for (const reg of pendingRegistrations) {
      const key = reg.city.trim().toLowerCase();
      const entry =
        map.get(key) ??
        (() => {
          const created: CityBarDatum = {
            city: reg.city.trim(),
            slug: reg.city.trim().toLowerCase().replace(/\s+/g, "-"),
            verifiedLive: 0,
            unverifiedLive: 0,
            pending: 0,
            total: 0,
          };
          map.set(key, created);
          return created;
        })();
      entry.pending += 1;
      entry.total += 1;
    }

    return [...map.values()].sort((a, b) => b.total - a.total || a.city.localeCompare(b.city));
  }, [data.cities, liveInstallers, pendingRegistrations]);

  const visibleCities = showAllCities ? cityBars : cityBars.slice(0, 14);
  const maxCityTotal = Math.max(...visibleCities.map((c) => c.total), 1);

  // Funnel calculation (PostHog style stepped conversion funnel)
  const totalPipeline = liveInstallers.length + pendingRegistrations.length;
  const approvedLive = liveInstallers.length;
  const contactConfirmed = liveInstallers.filter((i) => i.contactDetailsConfirmed).length;
  const regChecked = liveInstallers.filter((i) => i.companyRegistrationChecked).length;
  const schemeVerified = liveInstallers.filter(
    (i) => i.certificationIndependentlyVerified
  ).length;

  const funnelSteps = [
    {
      step: "1",
      label: "Total UK Pipeline",
      sub: "Scraped + Direct + Live",
      value: totalPipeline,
      color: "#051919",
    },
    {
      step: "2",
      label: "Published to Directory",
      sub: "Approved live listings",
      value: approvedLive,
      color: "#072E2D",
    },
    {
      step: "3",
      label: "Contact Confirmed",
      sub: "Verified phone or email",
      value: contactConfirmed,
      color: "#0ABAB5",
    },
    {
      step: "4",
      label: "Registration Checked",
      sub: "Company & register match",
      value: regChecked,
      color: "#56DFCF",
    },
    {
      step: "5",
      label: "Scheme Verified",
      sub: "NICEIC / NAPIT / ECA / SELECT",
      value: schemeVerified,
      color: "#ADEED9",
    },
  ];

  // Scheme distribution (combining pending registrations + live installers)
  const schemeSlices = React.useMemo<SchemeSlice[]>(() => {
    const counts = new Map<string, number>();
    for (const r of pendingRegistrations) {
      const code = SCHEME_PALETTE[r.schemeMembership] ? r.schemeMembership : "OTHER";
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }
    for (const i of liveInstallers) {
      const code =
        i.certifications.find((c) => SCHEME_PALETTE[c.code])?.code ?? "OTHER";
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }
    const fallbackPalette = {
      label: "Other / Andersen / EVCC",
      color: "#ADEED9",
      textColor: "#051919",
    };
    return [...counts.entries()]
      .map(([code, count]) => ({
        code,
        count,
        ...(SCHEME_PALETTE[code] ?? fallbackPalette),
      }))
      .sort((a, b) => b.count - a.count);
  }, [pendingRegistrations, liveInstallers]);

  const totalSchemes = Math.max(
    schemeSlices.reduce((acc, s) => acc + s.count, 0),
    1
  );

  // Enrichment health stats across pending queue + live directory
  const enrichment = React.useMemo(() => {
    const allRegs: AdminRegistration[] = data.registrations;
    const allLive: AdminInstaller[] = liveInstallers;
    const total = allRegs.length + allLive.length;
    const withEmail =
      allRegs.filter((r) => r.email && r.email.includes("@")).length +
      allLive.filter((i) => Boolean(i.emailDisplay)).length;
    const withWebsite =
      allRegs.filter((r) => Boolean(r.websiteUrl)).length +
      allLive.filter((i) => Boolean(i.websiteUrl)).length;
    const withPhone =
      allRegs.filter((r) => Boolean(r.phone?.trim())).length +
      allLive.filter((i) => Boolean(i.phoneDisplay)).length;
    const ozevCount =
      allRegs.filter((r) => r.ozevAuthorised === "yes").length +
      allLive.filter((i) => i.certifications.some((c) => c.code === "OZEV")).length;
    const commercialCapable =
      allRegs.filter((r) => r.segments === "both" || r.segments === "commercial").length +
      allLive.filter((i) => i.segmentsJson.includes("commercial")).length;

    const coveredCities = cityBars.filter((c) => c.total > 0).length;

    return {
      total: Math.max(total, 1),
      rawTotal: total,
      withEmail,
      withWebsite,
      withPhone,
      ozevCount,
      commercialCapable,
      coveredCities,
    };
  }, [data.registrations, liveInstallers, cityBars]);

  // Donut SVG math
  const donutRadius = 54;
  const donutCircumference = 2 * Math.PI * donutRadius;
  const donutSegments = React.useMemo(() => {
    let offset = 0;
    return schemeSlices.map((slice) => {
      const length = (slice.count / totalSchemes) * donutCircumference;
      const seg = {
        ...slice,
        dashArray: `${Math.max(length - 2, 0)} ${donutCircumference}`,
        dashOffset: -offset,
      };
      offset += length;
      return seg;
    });
  }, [schemeSlices, totalSchemes, donutCircumference]);

  const activeCitiesSpark = cityBars.slice(0, 8).map((c) => c.total).reverse();

  return (
    <div className="space-y-5">
      {/* Row 1: PostHog-style 5-Column KPI Insight Tiles */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <button
          type="button"
          onClick={() => onNavigate("registrations")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              UK Pipeline Total
            </span>
            <span className="rounded bg-mint/60 px-1.5 py-0.5 text-[10px] font-bold text-obsidian tabular-nums">
              {enrichment.coveredCities}/{data.cities.length} hubs
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {totalPipeline}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {pendingRegistrations.length} queued &middot; {approvedLive} live
              </p>
            </div>
            <Sparkline
              values={activeCitiesSpark.length > 1 ? activeCitiesSpark : [1, 4, 8, 12]}
              color="#0ABAB5"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("registrations")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Pending Verification
            </span>
            <span className="rounded bg-blush px-1.5 py-0.5 text-[10px] font-bold text-obsidian">
              Action needed
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {data.counts.pendingRegistrations}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Bulk-approve ready
              </p>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blush text-obsidian transition-transform group-hover:translate-x-0.5">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("verification")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Live Published
            </span>
            <span className="rounded bg-tint px-1.5 py-0.5 text-[10px] font-bold text-brand tabular-nums">
              {totalPipeline > 0
                ? `${Math.round((approvedLive / totalPipeline) * 100)}%`
                : "0%"}
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {data.counts.liveInstallers}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {data.counts.demoInstallers > 0
                  ? `+ ${data.counts.demoInstallers} demo`
                  : "0 demo records"}
              </p>
            </div>
            <CheckCircle2 className="h-6 w-6 text-teal" aria-hidden="true" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("verification")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Scheme Verified
            </span>
            <span className="rounded bg-obsidian px-1.5 py-0.5 text-[10px] font-bold text-aqua tabular-nums">
              {approvedLive > 0
                ? `${Math.round((schemeVerified / approvedLive) * 100)}%`
                : "0%"}
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {schemeVerified}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Independently checked
              </p>
            </div>
            <ShieldCheck className="h-6 w-6 text-obsidian" aria-hidden="true" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("quotes")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Quotes &amp; Inbox
            </span>
            <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] font-bold text-obsidian ring-1 ring-border tabular-nums">
              {data.counts.pendingClaims + data.counts.newContactMessages} open
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {data.counts.quotes}
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {data.counts.pendingClaims} claims &middot; {data.counts.newContactMessages} msgs
              </p>
            </div>
            <TrendingUp className="h-6 w-6 text-brand" aria-hidden="true" />
          </div>
        </button>
      </div>

      {/* Row 2: PostHog Analytical Charts — City Coverage Stacked Bar + 5-Step Funnel */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel A: UK City Coverage Stacked Bar Chart */}
        <section className="flex flex-col rounded-xl border border-border border-b-2 bg-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-obsidian text-aqua">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-obsidian">
                  UK Regional Hub Coverage
                </h2>
                <p className="text-[11px] text-muted">
                  Click any city bar to filter the review queue &amp; directory
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedCity !== "all" ? (
                <button
                  type="button"
                  onClick={() => onSelectCity("all")}
                  className="inline-flex items-center gap-1 rounded-md bg-obsidian px-2 py-1 text-[11px] font-bold text-aqua hover:bg-forest cursor-pointer"
                >
                  <Filter className="h-3 w-3" />
                  {selectedCity} &times;
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setShowAllCities((v) => !v)}
                className="rounded-md border border-border bg-canvas px-2.5 py-1 text-[11px] font-semibold text-obsidian hover:bg-tint cursor-pointer"
              >
                {showAllCities ? "Top 14 hubs" : `All ${cityBars.length} hubs`}
              </button>
            </div>
          </div>

          {/* Series Legend + Hover Readout */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-canvas/70 px-4 py-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs bg-obsidian" />
                Verified Live
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs bg-teal" />
                Published Live
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs bg-mint border border-obsidian/20" />
                Pending Queue
              </span>
            </div>
            <div className="font-mono text-[11px] font-semibold text-obsidian tabular-nums">
              {hoveredCity ? (
                <span>
                  {hoveredCity.city}: {hoveredCity.total} total ({hoveredCity.pending} pending,{" "}
                  {hoveredCity.verifiedLive + hoveredCity.unverifiedLive} live)
                </span>
              ) : (
                <span className="text-muted">Hover a bar for breakdown</span>
              )}
            </div>
          </div>

          {/* Interactive Bar Chart Body */}
          <div className="flex-1 p-4">
            <div className="space-y-2">
              {visibleCities.map((row) => {
                const isSelected =
                  selectedCity.toLowerCase() === row.city.toLowerCase();
                const verifiedW = (row.verifiedLive / maxCityTotal) * 100;
                const liveW = (row.unverifiedLive / maxCityTotal) * 100;
                const pendingW = (row.pending / maxCityTotal) * 100;

                return (
                  <button
                    key={row.city}
                    type="button"
                    onMouseEnter={() => setHoveredCity(row)}
                    onMouseLeave={() => setHoveredCity(null)}
                    onClick={() =>
                      onSelectCity(isSelected ? "all" : row.city)
                    }
                    className={cn(
                      "group grid w-full grid-cols-[136px_1fr_42px] items-center gap-3 rounded-md px-2 py-1 text-left transition-colors cursor-pointer",
                      isSelected
                        ? "bg-mint/45 ring-1 ring-obsidian/25"
                        : "hover:bg-canvas"
                    )}
                  >
                    <span className="flex items-center gap-1.5 truncate text-xs font-semibold text-obsidian">
                      <MapPin
                        className={cn(
                          "h-3 w-3 shrink-0",
                          isSelected ? "text-obsidian" : "text-teal"
                        )}
                        aria-hidden="true"
                      />
                      <span className="truncate">{row.city}</span>
                    </span>

                    <div className="relative h-5 w-full overflow-hidden rounded bg-canvas ring-1 ring-border/70">
                      <div className="flex h-full w-full items-stretch">
                        {row.verifiedLive > 0 ? (
                          <div
                            style={{ width: `${verifiedW}%` }}
                            className="h-full bg-obsidian transition-all duration-300"
                          />
                        ) : null}
                        {row.unverifiedLive > 0 ? (
                          <div
                            style={{ width: `${liveW}%` }}
                            className="h-full bg-teal transition-all duration-300"
                          />
                        ) : null}
                        {row.pending > 0 ? (
                          <div
                            style={{ width: `${pendingW}%` }}
                            className="h-full bg-mint transition-all duration-300 group-hover:bg-aqua"
                          />
                        ) : null}
                      </div>
                    </div>

                    <span className="text-right font-mono text-xs font-bold text-obsidian tabular-nums">
                      {row.total}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Panel B: PostHog-Style 5-Step Verification Conversion Funnel */}
        <section className="flex flex-col rounded-xl border border-border border-b-2 bg-white lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Verification Pipeline Funnel
              </h2>
              <p className="text-[11px] text-muted">
                Ingestion &rarr; Directory Publication &rarr; 4-Tier Audit
              </p>
            </div>
            <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[11px] font-bold text-obsidian ring-1 ring-border tabular-nums">
              {totalPipeline > 0
                ? `${Math.round((schemeVerified / totalPipeline) * 100)}% verified`
                : "0%"}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div className="space-y-3.5">
              {funnelSteps.map((st, idx) => {
                const pctOfFirst =
                  totalPipeline > 0
                    ? Math.round((st.value / totalPipeline) * 100)
                    : 0;
                const prevVal = idx > 0 ? (funnelSteps[idx - 1]?.value ?? st.value) : st.value;
                const stepConv =
                  idx === 0
                    ? 100
                    : prevVal > 0
                      ? Math.round((st.value / prevVal) * 100)
                      : 0;

                return (
                  <div key={st.step} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-canvas font-mono text-[10px] font-bold text-obsidian ring-1 ring-border">
                          {st.step}
                        </span>
                        <span className="text-xs font-bold text-obsidian">
                          {st.label}
                        </span>
                        <span className="hidden text-[11px] text-muted sm:inline">
                          &middot; {st.sub}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
                        <span className="font-bold text-obsidian">
                          {st.value}
                        </span>
                        <span className="w-10 text-right text-[11px] text-muted">
                          {pctOfFirst}%
                        </span>
                      </div>
                    </div>

                    <div className="relative h-6 w-full overflow-hidden rounded-md bg-canvas ring-1 ring-border/80">
                      <div
                        style={{
                          width: `${Math.max(pctOfFirst, st.value > 0 ? 3 : 0)}%`,
                          backgroundColor: st.color,
                        }}
                        className="flex h-full items-center px-2 transition-all duration-500"
                      >
                        {pctOfFirst >= 18 ? (
                          <span
                            className={cn(
                              "font-mono text-[10px] font-bold",
                              idx <= 1 ? "text-aqua" : "text-obsidian"
                            )}
                          >
                            {idx === 0 ? "100% baseline" : `${stepConv}% from step ${idx}`}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between rounded-lg border border-border bg-blush/55 px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-bold text-obsidian">
                  Ready to publish from queue?
                </p>
                <p className="text-[11px] text-obsidian/75">
                  Use bulk select in Registrations to publish cities in batches.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("registrations")}
                className="shrink-0 rounded-md bg-obsidian px-3 py-1.5 text-xs font-bold text-aqua hover:bg-forest cursor-pointer"
              >
                Review queue
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Scheme Breakdown Donut + Data Enrichment Quality */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel C: Electrical Scheme Breakdown */}
        <section className="rounded-xl border border-border border-b-2 bg-white lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Competent Person Scheme Breakdown
              </h2>
              <p className="text-[11px] text-muted">
                Click a scheme to filter contractor registrations
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-muted tabular-nums">
              n = {totalSchemes}
            </span>
          </div>

          <div className="grid items-center gap-6 p-4 sm:grid-cols-[150px_1fr]">
            {/* Crisp SVG Donut */}
            <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="h-36 w-36 -rotate-90"
                aria-label="Electrical scheme breakdown chart"
              >
                <circle
                  cx="70"
                  cy="70"
                  r={donutRadius}
                  fill="none"
                  stroke="#FAFDFC"
                  strokeWidth="18"
                />
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.code}
                    cx="70"
                    cy="70"
                    r={donutRadius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hoveredScheme === seg.code ? "22" : "18"}
                    strokeDasharray={seg.dashArray}
                    strokeDashoffset={seg.dashOffset}
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={() => setHoveredScheme(seg.code)}
                    onMouseLeave={() => setHoveredScheme(null)}
                    onClick={() => onFilterScheme(seg.code)}
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-obsidian tabular-nums">
                  {hoveredScheme
                    ? schemeSlices.find((s) => s.code === hoveredScheme)?.count ?? 0
                    : totalSchemes}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                  {hoveredScheme ?? "Records"}
                </span>
              </div>
            </div>

            {/* Interactive Breakdown Table */}
            <div className="space-y-1.5">
              {schemeSlices.map((slice) => {
                const pct = Math.round((slice.count / totalSchemes) * 100);
                return (
                  <button
                    key={slice.code}
                    type="button"
                    onMouseEnter={() => setHoveredScheme(slice.code)}
                    onMouseLeave={() => setHoveredScheme(null)}
                    onClick={() => onFilterScheme(slice.code)}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                      hoveredScheme === slice.code
                        ? "bg-mint/40"
                        : "hover:bg-canvas"
                    )}
                  >
                    <span className="flex items-center gap-2 font-semibold text-obsidian">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-xs border border-obsidian/15"
                        style={{ backgroundColor: slice.color }}
                      />
                      <span>{slice.label}</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono tabular-nums">
                      <span className="font-bold text-obsidian">
                        {slice.count}
                      </span>
                      <span className="w-9 text-right text-[11px] text-muted">
                        {pct}%
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Panel D: Enrichment & Contactability Scorecard */}
        <section className="rounded-xl border border-border border-b-2 bg-white lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Data Enrichment &amp; Contactability
              </h2>
              <p className="text-[11px] text-muted">
                Playwright-enriched contact signals across all {enrichment.rawTotal} contractors
              </p>
            </div>
            <span className="rounded bg-mint/60 px-2 py-0.5 font-mono text-[11px] font-bold text-obsidian">
              UK-Wide
            </span>
          </div>

          <div className="space-y-3.5 p-4">
            {[
              {
                label: "Verified Phone Number",
                icon: Phone,
                value: enrichment.withPhone,
                color: "bg-obsidian",
              },
              {
                label: "Public Website URL",
                icon: Globe,
                value: enrichment.withWebsite,
                color: "bg-forest",
              },
              {
                label: "Direct Contact Email",
                icon: Mail,
                value: enrichment.withEmail,
                color: "bg-teal",
              },
              {
                label: "Commercial / Workplace Capable",
                icon: BarChart3,
                value: enrichment.commercialCapable,
                color: "bg-aqua",
              },
              {
                label: "OZEV / OLEV Mentioned",
                icon: ShieldCheck,
                value: enrichment.ozevCount,
                color: "bg-mint",
              },
            ].map((metric) => {
              const Icon = metric.icon;
              const pct = Math.round((metric.value / enrichment.total) * 100);
              return (
                <div key={metric.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                      <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      {metric.label}
                    </span>
                    <span className="font-mono font-bold text-obsidian tabular-nums">
                      {metric.value}{" "}
                      <span className="font-normal text-muted">
                        ({pct}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-canvas ring-1 ring-border/70">
                    <div
                      style={{ width: `${pct}%` }}
                      className={cn("h-full rounded-full transition-all duration-500", metric.color)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
