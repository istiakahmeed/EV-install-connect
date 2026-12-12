"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  Home,
  KeyRound,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type ScenarioKey = "home" | "flat" | "solar" | "workplace";

interface ScenarioSpec {
  id: ScenarioKey;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  serviceSlug: string;
  hardwareMin: number;
  labourMin: number;
  baseMax: number;
  grantStatus: string;
  grantHighlight: boolean;
  headline: string;
  requirements: string[];
}

const SCENARIOS: ScenarioSpec[] = [
  {
    id: "home",
    label: "Home driveway",
    shortDesc: "7kW single-phase wallbox",
    icon: Home,
    serviceSlug: "home-ev-charger-installation",
    hardwareMin: 520,
    labourMin: 280,
    baseMax: 1150,
    grantStatus:
      "Freehold driveways are outside OZEV household grants — smart-tariff compatible chargers deliver the biggest ongoing savings.",
    grantHighlight: false,
    headline: "7kW smart residential wallbox",
    requirements: [
      "ENA Distribution Network Operator (DNO) notification",
      "BS 7671 Section 722 earthing & open-PEN fault protection",
      "Electrical Installation Certificate (EIC) & Part P sign-off",
    ],
  },
  {
    id: "flat",
    label: "Flat or rental",
    shortDesc: "Allocated bay / OZEV grant",
    icon: KeyRound,
    serviceSlug: "landlord-flat-charging",
    hardwareMin: 540,
    labourMin: 310,
    baseMax: 1300,
    grantStatus:
      "Eligible flat owners & renters with dedicated parking may claim up to £350 off via an OZEV-authorised installer.",
    grantHighlight: true,
    headline: "Allocated bay & leasehold charging",
    requirements: [
      "Written freeholder, managing agent, or landlord consent",
      "OZEV-authorised installer to deduct eligible grant on invoice",
      "Load management check for shared residential risers",
    ],
  },
  {
    id: "solar",
    label: "Solar PV home",
    shortDesc: "CT-clamp surplus diversion",
    icon: Sun,
    serviceSlug: "solar-ev-integration",
    hardwareMin: 640,
    labourMin: 310,
    baseMax: 1350,
    grantStatus:
      "Diverts surplus daytime solar generation directly to your EV while keeping off-peak smart tariff scheduling for winter.",
    grantHighlight: false,
    headline: "Solar PV & battery-integrated charging",
    requirements: [
      "CT clamp installation on incoming meter tails",
      "Coordination with existing home battery inverter settings",
      "Smart tariff fallback for winter overnight charging",
    ],
  },
  {
    id: "workplace",
    label: "Workplace & fleet",
    shortDesc: "Multi-bay AC/DC & WCS",
    icon: Building2,
    serviceSlug: "workplace-commercial-charging",
    hardwareMin: 780,
    labourMin: 420,
    baseMax: 2400,
    grantStatus:
      "Eligible UK businesses and charities can apply for the OZEV Workplace Charging Scheme per-socket contribution.",
    grantHighlight: true,
    headline: "Multi-bay commercial & depot charging",
    requirements: [
      "Site supply capacity survey & three-phase load balancing",
      "DNO commercial connection application before energisation",
      "Bollard protection, bay markings & commercial EICR",
    ],
  },
];

export function InstallationPlanner() {
  const [scenarioId, setScenarioId] = React.useState<ScenarioKey>("home");
  const [cableRun, setCableRun] = React.useState<"standard" | "extended">(
    "standard"
  );
  const [cableStyle, setCableStyle] = React.useState<"tethered" | "untethered">(
    "tethered"
  );

  const active =
    SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0]!;

  const cableAddonMin = cableRun === "extended" ? 180 : 0;
  const cableAddonMax = cableRun === "extended" ? 420 : 0;
  const styleAddon = cableStyle === "tethered" ? 40 : 0;

  const hardwareEst = active.hardwareMin + styleAddon;
  const labourEst = active.labourMin + cableAddonMin;
  const estMin = hardwareEst + labourEst;
  const estMax = active.baseMax + cableAddonMax + styleAddon;
  const hardwareShare = Math.round((hardwareEst / estMin) * 100);

  const quoteHref = `/request-a-quote?installationType=${
    scenarioId === "home"
      ? "home-ev-charger"
      : scenarioId === "flat"
        ? "landlord-flat"
        : scenarioId === "solar"
          ? "solar-ev-integration"
          : "workplace-commercial"
  }&notes=${encodeURIComponent(
    `Planner selection: ${active.label}, ${
      cableRun === "standard"
        ? "standard cable run (≤10m)"
        : "extended cable run (15m+)"
    }, ${cableStyle} charger.`
  )}`;

  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-obsidian sm:text-4xl">
            Estimate your UK installation before requesting quotes
          </h2>
          <p className="mt-2.5 text-base text-muted">
            Adjust your property setup and cabling distance to see indicative UK
            installed costs, OZEV grant rules, and required BS 7671 checks.
          </p>
        </div>

        {/* Unified Wise-style Architectural Split Calculator Canvas */}
        <div className="mt-10 overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_24px_60px_-32px_rgba(5,25,25,0.2)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Interactive Controls (7 cols, pure white) */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-7">
              <div className="space-y-8">
                <div>
                  <p className="text-xs font-bold text-obsidian">
                    1. Choose your property scenario
                  </p>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {SCENARIOS.map((s) => {
                      const Icon = s.icon;
                      const isActive = scenarioId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setScenarioId(s.id)}
                          className={cn(
                            "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                            isActive
                              ? "border-teal bg-mint/35 shadow-2xs"
                              : "border-border bg-canvas/60 hover:border-border-strong hover:bg-white"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                              isActive
                                ? "bg-obsidian text-aqua"
                                : "bg-white text-obsidian ring-1 ring-border"
                            )}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-obsidian">
                              {s.label}
                            </p>
                            <p className="mt-0.5 text-xs text-muted">
                              {s.shortDesc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-6 border-t border-border pt-7 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold text-obsidian">
                      2. Cable run from fuse box
                    </p>
                    <div className="mt-2.5 inline-flex w-full rounded-full border border-border bg-canvas p-1">
                      {(
                        [
                          { id: "standard", label: "Standard (≤10m)" },
                          { id: "extended", label: "Extended (15m+)" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCableRun(opt.id)}
                          className={cn(
                            "flex-1 rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer",
                            cableRun === opt.id
                              ? "bg-obsidian text-aqua"
                              : "text-muted hover:text-obsidian"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-obsidian">
                      3. Charger cable style
                    </p>
                    <div className="mt-2.5 inline-flex w-full rounded-full border border-border bg-canvas p-1">
                      {(
                        [
                          { id: "tethered", label: "Tethered" },
                          { id: "untethered", label: "Untethered" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setCableStyle(opt.id)}
                          className={cn(
                            "flex-1 rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer",
                            cableStyle === opt.id
                              ? "bg-obsidian text-aqua"
                              : "text-muted hover:text-obsidian"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Hardware vs Installation Breakdown Bar */}
              <div className="mt-8 border-t border-border pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-obsidian">
                    Typical cost split (indicative guidance)
                  </span>
                  <span className="text-muted tabular-nums">
                    Hardware ~{hardwareShare}% &middot; Installation ~
                    {100 - hardwareShare}%
                  </span>
                </div>
                <div className="mt-2.5 flex h-2.5 w-full overflow-hidden rounded-full bg-blush">
                  <div
                    className="h-full bg-teal transition-all duration-300"
                    style={{ width: `${hardwareShare}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center gap-4 text-[11px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-teal" />
                    Smart charger unit
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blush ring-1 ring-border" />
                    Labour, cabling, testing &amp; DNO
                  </span>
                </div>
              </div>
            </div>

            {/* Right High-Contrast Obsidian Live Estimate Receipt (5 cols) */}
            <div className="flex flex-col justify-between bg-obsidian p-6 text-white sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-mint/80">
                    Indicative UK range
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white">
                    {scenarioId === "workplace"
                      ? "Per socket"
                      : "Supplied & fitted"}
                  </span>
                </div>

                <p className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.03em] text-aqua tabular-nums sm:text-5xl">
                  £{estMin.toLocaleString("en-GB")} – £
                  {estMax.toLocaleString("en-GB")}
                </p>

                <p className="mt-3 text-sm font-semibold text-white">
                  {active.headline}
                </p>

                <div
                  className={cn(
                    "mt-5 rounded-2xl p-4 text-xs leading-relaxed",
                    active.grantHighlight
                      ? "bg-blush text-obsidian"
                      : "border border-white/10 bg-white/[0.06] text-white/80"
                  )}
                >
                  <span className="font-bold">
                    {active.grantHighlight ? "OZEV Grant Eligible: " : "Note: "}
                  </span>
                  {active.grantStatus}
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-white/85">
                  {active.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aqua"
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                <Link
                  href={quoteHref}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-teal px-5 text-sm font-bold text-obsidian hover:bg-aqua transition-colors"
                >
                  Request tailored quotes with this setup
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/installers?service=${active.serviceSlug}`}
                  className="inline-flex h-10 w-full items-center justify-center rounded-full text-xs font-semibold text-mint hover:text-white transition-colors"
                >
                  Browse {active.label.toLowerCase()} installers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
