"use client";

import * as React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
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
  filterKey?: string;
}

const SCHEME_PALETTE: Record<string, { label: string; color: string }> = {
  OZEV: { label: "OZEV Authorised", color: "#0ABAB5" },
  NICEIC: { label: "NICEIC", color: "#051919" },
  NAPIT: { label: "NAPIT", color: "#072E2D" },
  ECA: { label: "ECA", color: "#088F8B" },
  SELECT: { label: "SELECT (Scotland)", color: "#56DFCF" },
  OTHER: { label: "Other Trade Scheme", color: "#ADEED9" },
  NONE: { label: "Unlisted", color: "#DCEAE6" },
};

function fmt(n: number): string {
  return n.toLocaleString("en-GB");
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

  // City coverage stacked bars across all 25 UK hubs (pending queue + live published)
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

    return [...map.values()].sort(
      (a, b) => b.total - a.total || a.city.localeCompare(b.city)
    );
  }, [data.cities, liveInstallers, pendingRegistrations]);

  const visibleCities = showAllCities ? cityBars : cityBars.slice(0, 14);
  const maxCityTotal = Math.max(...visibleCities.map((c) => c.total), 1);

  // Funnel steps (clean deduplicated totals: pending queue + live directory)
  const totalContractors = liveInstallers.length + pendingRegistrations.length;
  const publishedCount = liveInstallers.length;
  const contactConfirmed = liveInstallers.filter(
    (i) => i.contactDetailsConfirmed
  ).length;
  const regChecked = liveInstallers.filter(
    (i) => i.companyRegistrationChecked
  ).length;
  const schemeVerified = liveInstallers.filter(
    (i) => i.certificationIndependentlyVerified
  ).length;

  const funnelSteps = [
    {
      step: "1",
      label: "Total Contractors",
      sub: "Queued and live across UK",
      value: totalContractors,
      color: "#051919",
    },
    {
      step: "2",
      label: "Published Live",
      sub: "Visible in public directory",
      value: publishedCount,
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
      label: "Company Checked",
      sub: "Business registration verified",
      value: regChecked,
      color: "#56DFCF",
    },
    {
      step: "5",
      label: "Scheme Verified",
      sub: "NICEIC, NAPIT, ECA, or SELECT",
      value: schemeVerified,
      color: "#ADEED9",
    },
  ];

  // Accreditation & scheme breakdown (breaks out OZEV cleanly instead of lumping under "Other")
  const schemeSlices = React.useMemo<SchemeSlice[]>(() => {
    const counts = new Map<string, number>();

    for (const r of pendingRegistrations) {
      let code = SCHEME_PALETTE[r.schemeMembership] ? r.schemeMembership : "OTHER";
      if ((code === "OTHER" || code === "NONE") && r.ozevAuthorised === "yes") {
        code = "OZEV";
      }
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }

    for (const i of liveInstallers) {
      const primaryCert = i.certifications.find(
        (c) =>
          c.code === "NICEIC" ||
          c.code === "NAPIT" ||
          c.code === "ECA" ||
          c.code === "SELECT"
      );
      const hasOzev = i.certifications.some((c) => c.code === "OZEV");
      const code = primaryCert?.code ?? (hasOzev ? "OZEV" : "OTHER");
      counts.set(code, (counts.get(code) ?? 0) + 1);
    }

    const fallback = { label: "Other Trade Scheme", color: "#ADEED9" };
    return [...counts.entries()]
      .map(([code, count]) => ({
        code,
        count,
        ...(SCHEME_PALETTE[code] ?? fallback),
      }))
      .sort((a, b) => b.count - a.count);
  }, [pendingRegistrations, liveInstallers]);

  const totalSchemes = Math.max(
    schemeSlices.reduce((acc, s) => acc + s.count, 0),
    1
  );

  // Profile completeness (strictly deduplicated: pendingRegistrations + liveInstallers === totalContractors)
  const completeness = React.useMemo(() => {
    const pending: AdminRegistration[] = pendingRegistrations;
    const live: AdminInstaller[] = liveInstallers;
    const rawTotal = pending.length + live.length;
    const denom = Math.max(rawTotal, 1);

    const withEmail =
      pending.filter((r) => r.email && r.email.includes("@")).length +
      live.filter((i) => Boolean(i.emailDisplay)).length;
    const withWebsite =
      pending.filter((r) => Boolean(r.websiteUrl)).length +
      live.filter((i) => Boolean(i.websiteUrl)).length;
    const withPhone =
      pending.filter((r) => Boolean(r.phone?.trim())).length +
      live.filter((i) => Boolean(i.phoneDisplay)).length;
    const ozevCount =
      pending.filter((r) => r.ozevAuthorised === "yes").length +
      live.filter((i) => i.certifications.some((c) => c.code === "OZEV")).length;
    const commercialCapable =
      pending.filter(
        (r) => r.segments === "both" || r.segments === "commercial"
      ).length +
      live.filter((i) => i.segmentsJson.includes("commercial")).length;

    const coveredCities = cityBars.filter((c) => c.total > 0).length;

    return {
      denom,
      rawTotal,
      withEmail,
      withWebsite,
      withPhone,
      ozevCount,
      commercialCapable,
      coveredCities,
    };
  }, [pendingRegistrations, liveInstallers, cityBars]);

  // Donut SVG geometry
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

  const publishedPct =
    totalContractors > 0
      ? Math.round((publishedCount / totalContractors) * 100)
      : 0;
  const verifiedPct =
    publishedCount > 0
      ? Math.round((schemeVerified / publishedCount) * 100)
      : 0;

  return (
    <div className="space-y-5">
      {/* Row 1: 5 Crisp KPI Summary Cards */}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <button
          type="button"
          onClick={() => onNavigate("registrations")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Total Contractors
            </span>
            <span className="rounded bg-mint/65 px-1.5 py-0.5 text-[10px] font-bold text-obsidian tabular-nums">
              {completeness.coveredCities}/{data.cities.length} cities
            </span>
          </div>
          <div className="mt-3">
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
              {fmt(totalContractors)}
            </p>
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-[11px] text-muted tabular-nums">
                {fmt(pendingRegistrations.length)} queued &middot;{" "}
                {fmt(publishedCount)} live
              </p>
            </div>
            <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-canvas">
              <div
                style={{ width: `${publishedPct}%` }}
                className="h-full bg-teal"
              />
              <div
                style={{ width: `${100 - publishedPct}%` }}
                className="h-full bg-mint"
              />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("registrations")}
          className="group flex flex-col justify-between rounded-xl border border-border border-b-2 bg-white p-4 text-left transition-all hover:border-obsidian/40 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Pending Review
            </span>
            {data.counts.pendingRegistrations > 0 ? (
              <span className="rounded bg-blush px-1.5 py-0.5 text-[10px] font-bold text-obsidian">
                Needs review
              </span>
            ) : (
              <span className="rounded bg-mint px-1.5 py-0.5 text-[10px] font-bold text-obsidian">
                All clear
              </span>
            )}
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {fmt(data.counts.pendingRegistrations)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                Awaiting approval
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
              Published Live
            </span>
            <span className="rounded bg-tint px-1.5 py-0.5 text-[10px] font-bold text-brand tabular-nums">
              {publishedPct}%
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {fmt(data.counts.liveInstallers)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                {data.counts.demoInstallers > 0
                  ? `${data.counts.demoInstallers} demo hidden`
                  : "Active in directory"}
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
              {verifiedPct}%
            </span>
          </div>
          <div className="mt-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-obsidian tabular-nums">
                {fmt(schemeVerified)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                Independently audited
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
                {fmt(data.counts.quotes)}
              </p>
              <p className="mt-1 text-[11px] text-muted">
                {data.counts.pendingClaims} claims &middot;{" "}
                {data.counts.newContactMessages} messages
              </p>
            </div>
            <TrendingUp className="h-6 w-6 text-brand" aria-hidden="true" />
          </div>
        </button>
      </div>

      {/* Row 2: City Coverage Stacked Bar Chart + Verification Conversion Funnel */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel A: UK Coverage by City */}
        <section className="flex flex-col rounded-xl border border-border border-b-2 bg-white lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-obsidian text-aqua">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-obsidian">
                  Coverage by UK City
                </h2>
                <p className="text-[11px] text-muted">
                  Select a city to filter listings across the dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {selectedCity !== "all" ? (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate("registrations")}
                    className="inline-flex items-center gap-1 rounded-md bg-mint px-2.5 py-1 text-[11px] font-bold text-obsidian hover:bg-aqua cursor-pointer"
                  >
                    Open {selectedCity}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCity("all")}
                    className="inline-flex items-center gap-1 rounded-md bg-obsidian px-2 py-1 text-[11px] font-bold text-aqua hover:bg-forest cursor-pointer"
                  >
                    <Filter className="h-3 w-3" />
                    Clear
                  </button>
                </>
              ) : null}
              <button
                type="button"
                onClick={() => setShowAllCities((v) => !v)}
                className="rounded-md border border-border bg-canvas px-2.5 py-1 text-[11px] font-semibold text-obsidian hover:bg-tint cursor-pointer"
              >
                {showAllCities ? "Top 14 cities" : `All ${cityBars.length} cities`}
              </button>
            </div>
          </div>

          {/* Series Legend + Hover Readout */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-canvas/70 px-4 py-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs bg-obsidian" />
                Verified
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs bg-teal" />
                Published
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                <span className="h-2.5 w-2.5 rounded-xs border border-obsidian/20 bg-mint" />
                Pending
              </span>
            </div>
            <div className="font-mono text-[11px] font-semibold text-obsidian tabular-nums">
              {hoveredCity ? (
                <span>
                  {hoveredCity.city}: {fmt(hoveredCity.total)} total (
                  {fmt(hoveredCity.verifiedLive + hoveredCity.unverifiedLive)} live,{" "}
                  {fmt(hoveredCity.pending)} pending)
                </span>
              ) : (
                <span className="font-sans font-normal text-muted">
                  Hover any row for breakdown
                </span>
              )}
            </div>
          </div>

          {/* Interactive Bar Chart Body */}
          <div className="flex-1 p-4">
            <div className="space-y-1.5">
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
                    onClick={() => onSelectCity(isSelected ? "all" : row.city)}
                    className={cn(
                      "group grid w-full grid-cols-[156px_1fr_44px] items-center gap-3 rounded-md px-2 py-1 text-left transition-colors cursor-pointer",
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
                      {fmt(row.total)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Panel B: 5-Step Verification Conversion Funnel (Zero Line Wrapping / Zero Phantom 0% Slivers) */}
        <section className="flex flex-col rounded-xl border border-border border-b-2 bg-white lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Verification Funnel
              </h2>
              <p className="text-[11px] text-muted">
                Approval and audit progression across all listings
              </p>
            </div>
            <span className="rounded bg-canvas px-2 py-0.5 font-mono text-[11px] font-bold text-obsidian ring-1 ring-border tabular-nums">
              {totalContractors > 0
                ? `${Math.round((schemeVerified / totalContractors) * 100)}% verified`
                : "0% verified"}
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-4">
            <div className="space-y-4">
              {funnelSteps.map((st, idx) => {
                const pctOfTotal =
                  totalContractors > 0
                    ? Math.round((st.value / totalContractors) * 100)
                    : 0;
                const prevVal =
                  idx > 0 ? (funnelSteps[idx - 1]?.value ?? st.value) : st.value;
                const stepConv =
                  idx === 0
                    ? 100
                    : prevVal > 0
                      ? Math.round((st.value / prevVal) * 100)
                      : 0;

                return (
                  <div key={st.step} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-canvas font-mono text-[10px] font-bold text-obsidian ring-1 ring-border">
                          {st.step}
                        </span>
                        <span className="truncate text-xs font-bold text-obsidian">
                          {st.label}
                        </span>
                        {idx > 0 && st.value > 0 ? (
                          <span className="hidden shrink-0 rounded bg-tint px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand tabular-nums sm:inline-flex">
                            {stepConv}% of step {idx}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 font-mono text-xs tabular-nums">
                        <span className="font-bold text-obsidian">
                          {fmt(st.value)}
                        </span>
                        <span className="w-9 text-right text-[11px] text-muted">
                          {pctOfTotal}%
                        </span>
                      </div>
                    </div>

                    <div className="relative h-5 w-full overflow-hidden rounded-md bg-canvas ring-1 ring-border/80">
                      {st.value > 0 ? (
                        <div
                          style={{
                            width: `${Math.max(pctOfTotal, 2)}%`,
                            backgroundColor: st.color,
                          }}
                          className="flex h-full items-center overflow-hidden transition-all duration-500"
                        >
                          {pctOfTotal >= 32 ? (
                            <span
                              className={cn(
                                "whitespace-nowrap px-2.5 font-mono text-[10px] font-bold",
                                idx <= 1 ? "text-aqua" : "text-obsidian"
                              )}
                            >
                              {idx === 0
                                ? `${fmt(st.value)} contractors`
                                : `${stepConv}% conversion`}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                    </div>

                    <p className="text-[11px] text-muted">{st.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-border bg-blush/55 px-3.5 py-3 text-xs">
              <div>
                <p className="font-bold text-obsidian">
                  {data.counts.pendingRegistrations > 0
                    ? `${fmt(data.counts.pendingRegistrations)} listings awaiting review`
                    : "Review queue is up to date"}
                </p>
                <p className="mt-0.5 text-[11px] text-obsidian/75">
                  Filter by city and approve contractors in batches.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("registrations")}
                className="shrink-0 rounded-md bg-obsidian px-3 py-1.5 text-xs font-bold text-aqua hover:bg-forest cursor-pointer"
              >
                Open queue
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Row 3: Accreditations & Schemes Donut + Profile Completeness */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel C: Accreditations & Schemes */}
        <section className="rounded-xl border border-border border-b-2 bg-white lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Accreditations &amp; Schemes
              </h2>
              <p className="text-[11px] text-muted">
                Click any accreditation to filter pending registrations
              </p>
            </div>
            <span className="font-mono text-[11px] font-bold text-muted tabular-nums">
              {fmt(totalSchemes)} total
            </span>
          </div>

          <div className="grid items-center gap-6 p-4 sm:grid-cols-[150px_1fr]">
            {/* Crisp SVG Donut */}
            <div className="relative mx-auto flex h-36 w-36 items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="h-36 w-36 -rotate-90"
                aria-label="Accreditation and scheme distribution chart"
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
                <span className="font-[family-name:var(--font-display)] text-xl font-bold text-obsidian tabular-nums">
                  {fmt(
                    hoveredScheme
                      ? (schemeSlices.find((s) => s.code === hoveredScheme)
                          ?.count ?? 0)
                      : totalSchemes
                  )}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                  {hoveredScheme ?? "Total"}
                </span>
              </div>
            </div>

            {/* Interactive Breakdown Legend */}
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
                        {fmt(slice.count)}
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

        {/* Panel D: Profile Completeness */}
        <section className="rounded-xl border border-border border-b-2 bg-white lg:col-span-6">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-obsidian">
                Profile Completeness
              </h2>
              <p className="text-[11px] text-muted">
                Contact and service details across all {fmt(completeness.rawTotal)}{" "}
                contractors
              </p>
            </div>
            <span className="rounded bg-mint/60 px-2 py-0.5 font-mono text-[11px] font-bold text-obsidian">
              UK Coverage
            </span>
          </div>

          <div className="space-y-3.5 p-4">
            {[
              {
                label: "Phone Number",
                icon: Phone,
                value: completeness.withPhone,
                color: "bg-obsidian",
              },
              {
                label: "OZEV Authorised",
                icon: ShieldCheck,
                value: completeness.ozevCount,
                color: "bg-forest",
              },
              {
                label: "Contact Email",
                icon: Mail,
                value: completeness.withEmail,
                color: "bg-teal",
              },
              {
                label: "Website URL",
                icon: Globe,
                value: completeness.withWebsite,
                color: "bg-aqua",
              },
              {
                label: "Commercial & Workplace",
                icon: Briefcase,
                value: completeness.commercialCapable,
                color: "bg-mint",
              },
            ].map((metric) => {
              const Icon = metric.icon;
              const pct = Math.round((metric.value / completeness.denom) * 100);
              return (
                <div key={metric.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
                      <Icon
                        className="h-3.5 w-3.5 text-brand"
                        aria-hidden="true"
                      />
                      {metric.label}
                    </span>
                    <span className="font-mono font-bold text-obsidian tabular-nums">
                      {fmt(metric.value)}{" "}
                      <span className="font-normal text-muted">({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-canvas ring-1 ring-border/70">
                    {metric.value > 0 ? (
                      <div
                        style={{ width: `${pct}%` }}
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          metric.color
                        )}
                      />
                    ) : null}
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
