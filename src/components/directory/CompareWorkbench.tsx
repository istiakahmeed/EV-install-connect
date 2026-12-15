"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { UK_CITIES } from "@/lib/data/locations";
import { cn } from "@/lib/utils/cn";
import {
  MAX_COMPARE,
  buildCompareHref,
  useCompare,
} from "@/components/directory/CompareProvider";
import { VerificationBadge } from "@/components/directory/VerificationBadge";
import { CompareInstallerPicker } from "@/components/directory/CompareInstallerPicker";

const CITY_BY_SLUG = new Map(UK_CITIES.map((city) => [city.slug, city]));

const SAMPLE_CITY_PRESETS = [
  {
    citySlug: "london",
    label: "Compare London installers",
    detail: "UK Power Networks · Residential & commercial",
  },
  {
    citySlug: "manchester",
    label: "Compare Manchester installers",
    detail: "Electricity North West · Home & workplace",
  },
  {
    citySlug: "birmingham",
    label: "Compare Birmingham installers",
    detail: "National Grid ED · Midlands coverage",
  },
] as const;

function countVerificationChecks(installer: InstallerRecord): number {
  const v = installer.verification;
  return [
    v.companyClaimed,
    v.companyRegistrationChecked,
    v.certificationIndependentlyVerified,
    v.contactDetailsConfirmed,
  ].filter(Boolean).length;
}

function getCommonPostcode(items: InstallerRecord[]): string {
  if (items.length === 0) return "";
  const sets = items.map(
    (item) => new Set(item.postcodeAreas.map((p) => p.toUpperCase()))
  );
  const firstSet = sets[0];
  if (firstSet) {
    for (const area of firstSet) {
      if (sets.every((set) => set.has(area))) {
        return area;
      }
    }
  }
  return items[0]?.postcodeAreas[0] ?? "";
}

function formatHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

interface CompareRowSpec {
  id: string;
  label: string;
  sublabel?: string;
  /** Stringified comparable values per installer to detect differences */
  signatures: string[];
  renderCell: (installer: InstallerRecord) => React.ReactNode;
}

interface CompareSectionSpec {
  id: string;
  title: string;
  subtitle: string;
  rows: CompareRowSpec[];
}

interface CompareWorkbenchProps {
  initialInstallers: InstallerRecord[];
  hasUrlParam: boolean;
}

export function CompareWorkbench({
  initialInstallers,
  hasUrlParam,
}: CompareWorkbenchProps) {
  const {
    items: contextItems,
    hydrated,
    addInstaller,
    replaceInstaller,
    setInstallers,
    removeInstaller,
    clearAll,
    showToast,
  } = useCompare();

  const [differencesOnly, setDifferencesOnly] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [loadingPreset, setLoadingPreset] = React.useState<string | null>(null);
  const [expandedPostcodes, setExpandedPostcodes] = React.useState<
    Record<string, boolean>
  >({});
  const [pickerState, setPickerState] = React.useState<{
    open: boolean;
    mode: "add" | "swap";
    swapIndex: number;
    swappingName?: string;
  }>({ open: false, mode: "add", swapIndex: -1 });

  const urlSyncedRef = React.useRef(false);

  // If the page was opened with ?installers=slug1,slug2, load those into CompareProvider once.
  React.useEffect(() => {
    if (urlSyncedRef.current) return;
    urlSyncedRef.current = true;
    if (hasUrlParam && initialInstallers.length > 0) {
      setInstallers(initialInstallers);
    }
  }, [hasUrlParam, initialInstallers, setInstallers]);

  // Active list uses SSR initialInstallers immediately before client hydration to avoid flicker
  const activeItems = React.useMemo(() => {
    if (!hydrated && hasUrlParam && initialInstallers.length > 0) {
      return initialInstallers;
    }
    return contextItems;
  }, [hydrated, hasUrlParam, initialInstallers, contextItems]);

  // Keep browser URL synced with current compared slugs for instant sharing/bookmarking
  React.useEffect(() => {
    if (!hydrated) return;
    const nextHref = buildCompareHref(activeItems);
    const current = window.location.pathname + window.location.search;
    if (current !== nextHref) {
      window.history.replaceState(null, "", nextHref);
    }
  }, [activeItems, hydrated]);

  const handleCopyShareLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${buildCompareHref(activeItems)}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast("Comparison link copied to clipboard");
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      showToast("Copy the URL from your browser address bar to share");
    }
  };

  const handleLoadCityPreset = async (citySlug: string) => {
    setLoadingPreset(citySlug);
    try {
      const res = await fetch(
        `/api/installers/search?city=${encodeURIComponent(citySlug)}&limit=3`
      );
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { items?: InstallerRecord[] };
      if (data.items && data.items.length > 0) {
        setInstallers(data.items.slice(0, MAX_COMPARE));
      } else {
        showToast("No installers found for that city yet.");
      }
    } catch {
      showToast("Could not load sample comparison right now.");
    } finally {
      setLoadingPreset(null);
    }
  };

  const sections = React.useMemo<CompareSectionSpec[]>(() => {
    if (activeItems.length === 0) return [];

    return [
      {
        id: "verification",
        title: "Verification & trust checks",
        subtitle:
          "How each contractor currently stands across our 4-tier verification framework.",
        rows: [
          {
            id: "audit-score",
            label: "Verification progress",
            sublabel: "4-tier directory checks completed",
            signatures: activeItems.map((item) =>
              String(countVerificationChecks(item))
            ),
            renderCell: (item) => {
              const score = countVerificationChecks(item);
              return (
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-obsidian tabular-nums">
                      {score} / 4
                    </span>
                    <span className="text-[11px] font-medium text-muted">
                      {score === 4
                        ? "All checks complete"
                        : score >= 2
                          ? "Partially verified"
                          : score === 1
                            ? "Basic check"
                            : "Awaiting verification"}
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-4 gap-1"
                    aria-label={`${score} of 4 checks completed`}
                  >
                    {[0, 1, 2, 3].map((step) => (
                      <span
                        key={step}
                        className={cn(
                          "h-1.5 rounded-full",
                          step < score ? "bg-teal" : "bg-border"
                        )}
                      />
                    ))}
                  </div>
                </div>
              );
            },
          },
          {
            id: "scheme-verified",
            label: "Independent scheme check",
            sublabel: "NICEIC / NAPIT / ECA / SELECT register",
            signatures: activeItems.map((i) =>
              String(i.verification.certificationIndependentlyVerified)
            ),
            renderCell: (item) =>
              item.verification.certificationIndependentlyVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-1 text-xs font-bold text-obsidian">
                  <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                  Independently verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-2.5 py-1 text-xs font-semibold text-obsidian/80">
                  Pending / self-declared
                </span>
              ),
          },
          {
            id: "company-claimed",
            label: "Listing ownership",
            sublabel: "Managed directly by the installer",
            signatures: activeItems.map((i) =>
              String(i.verification.companyClaimed)
            ),
            renderCell: (item) =>
              item.verification.companyClaimed ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <Check className="h-4 w-4 text-teal" />
                  Claimed by company
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Minus className="h-3.5 w-3.5 text-border-strong" />
                  Unclaimed listing
                </span>
              ),
          },
          {
            id: "registration-checked",
            label: "Company registration",
            sublabel: "Companies House / public register",
            signatures: activeItems.map((i) =>
              String(i.verification.companyRegistrationChecked)
            ),
            renderCell: (item) =>
              item.verification.companyRegistrationChecked ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <Check className="h-4 w-4 text-teal" />
                  Checked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Minus className="h-3.5 w-3.5 text-border-strong" />
                  Not yet checked
                </span>
              ),
          },
          {
            id: "contact-confirmed",
            label: "Contact details confirmed",
            sublabel: "Direct phone or business email",
            signatures: activeItems.map((i) =>
              String(i.verification.contactDetailsConfirmed)
            ),
            renderCell: (item) =>
              item.verification.contactDetailsConfirmed ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
                  <Check className="h-4 w-4 text-teal" />
                  Confirmed
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Minus className="h-3.5 w-3.5 text-border-strong" />
                  Pending confirmation
                </span>
              ),
          },
        ],
      },
      {
        id: "accreditations",
        title: "Electrical schemes & sectors",
        subtitle:
          "Competent person schemes listed for BS 7671 compliance and customer types served.",
        rows: [
          {
            id: "schemes",
            label: "Listed schemes",
            sublabel: "UK electrical registration bodies",
            signatures: activeItems.map((i) =>
              i.certifications
                .map((c) => c.code)
                .sort()
                .join(",")
            ),
            renderCell: (item) =>
              item.certifications.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {item.certifications.map((cert) => (
                    <span
                      key={cert.code}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold",
                        cert.verificationState === "independently_verified"
                          ? "border-teal/50 bg-mint/60 text-obsidian"
                          : "border-border bg-canvas text-obsidian"
                      )}
                    >
                      {cert.verificationState === "independently_verified" ? (
                        <Check className="h-3 w-3 text-forest" />
                      ) : null}
                      {cert.code}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-muted">None listed</span>
              ),
          },
          {
            id: "segments",
            label: "Customer sectors",
            sublabel: "Homeowners vs business sites",
            signatures: activeItems.map((i) =>
              [...i.segments].sort().join(",")
            ),
            renderCell: (item) => (
              <div className="flex flex-wrap gap-1.5">
                {item.segments.map((seg) => (
                  <span
                    key={seg}
                    className="rounded-full border border-border bg-canvas px-2.5 py-0.5 text-xs font-semibold capitalize text-obsidian"
                  >
                    {seg === "residential" ? "Residential / Home" : "Commercial / Workplace"}
                  </span>
                ))}
              </div>
            ),
          },
        ],
      },
      {
        id: "brands",
        title: "Charger brand compatibility",
        subtitle:
          "Side-by-side matrix of major UK home and commercial EV charge point manufacturers.",
        rows: CHARGER_BRANDS.map((brand) => ({
          id: `brand-${brand.slug}`,
          label: brand.name,
          sublabel: brand.typicalUse,
          signatures: activeItems.map((i) =>
            String(i.chargerBrands.includes(brand.slug))
          ),
          renderCell: (item) => {
            const supported = item.chargerBrands.includes(brand.slug);
            return supported ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/65 px-2.5 py-1 text-xs font-bold text-obsidian">
                <Check className="h-3.5 w-3.5 text-forest" />
                Supported
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Minus className="h-3.5 w-3.5 text-border-strong" />
                Not listed
              </span>
            );
          },
        })),
      },
      {
        id: "services",
        title: "Services & installation scope",
        subtitle:
          "Domestic driveways, solar PV diversion, flats, load management, and fleet bays.",
        rows: SERVICE_CATEGORIES.map((service) => ({
          id: `service-${service.slug}`,
          label: service.shortName,
          sublabel:
            service.segment === "residential"
              ? "Home"
              : service.segment === "commercial"
                ? "Business"
                : "Home & business",
          signatures: activeItems.map((i) =>
            String(i.services.includes(service.slug))
          ),
          renderCell: (item) => {
            const offered = item.services.includes(service.slug);
            return offered ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-obsidian">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-obsidian text-aqua">
                  <Check className="h-3 w-3" />
                </span>
                Offered
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Minus className="h-3.5 w-3.5 text-border-strong" />
                Not listed
              </span>
            );
          },
        })),
      },
      {
        id: "coverage",
        title: "Coverage & regional grid",
        subtitle:
          "Operating base, local Distribution Network Operator (DNO), and covered UK postcodes.",
        rows: [
          {
            id: "base-city",
            label: "Primary location",
            signatures: activeItems.map((i) => `${i.cityName}, ${i.region}`),
            renderCell: (item) => (
              <div className="flex items-start gap-1.5 text-xs font-semibold text-obsidian">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                <span>
                  {item.cityName}, {item.region}
                </span>
              </div>
            ),
          },
          {
            id: "dno",
            label: "Regional DNO",
            sublabel: "Notified for 7kW+ & fuse checks",
            signatures: activeItems.map(
              (i) => CITY_BY_SLUG.get(i.citySlug)?.dnoName ?? "Regional UK DNO"
            ),
            renderCell: (item) => {
              const cityMeta = CITY_BY_SLUG.get(item.citySlug);
              return (
                <div className="flex items-start gap-1.5 text-xs font-semibold text-obsidian">
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                  <span>{cityMeta?.dnoName ?? "Regional UK DNO"}</span>
                </div>
              );
            },
          },
          {
            id: "postcodes",
            label: "Postcode coverage",
            sublabel: "UK outward postcode prefixes",
            signatures: activeItems.map((i) =>
              [...i.postcodeAreas].sort().join(",")
            ),
            renderCell: (item) => {
              const expanded = Boolean(expandedPostcodes[item.id]);
              const visible = expanded
                ? item.postcodeAreas
                : item.postcodeAreas.slice(0, 8);
              const hiddenCount = item.postcodeAreas.length - visible.length;

              return (
                <div>
                  <div className="flex flex-wrap gap-1">
                    {visible.map((pc) => (
                      <span
                        key={pc}
                        className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-bold text-obsidian tabular-nums"
                      >
                        {pc}
                      </span>
                    ))}
                    {hiddenCount > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPostcodes((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="rounded-md bg-mint/60 px-2 py-0.5 text-[11px] font-bold text-obsidian hover:bg-mint cursor-pointer tabular-nums"
                      >
                        +{hiddenCount} more
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            },
          },
        ],
      },
      {
        id: "contact",
        title: "Direct contact channels",
        subtitle:
          "Published direct contact routes or free quote matching through EVInstallConnect.",
        rows: [
          {
            id: "phone",
            label: "Telephone",
            signatures: activeItems.map(
              (i) => i.contact.phoneDisplay ?? "none"
            ),
            renderCell: (item) =>
              item.contact.phoneDisplay ? (
                <a
                  href={`tel:${item.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-obsidian underline decoration-teal/60 underline-offset-4 hover:text-brand tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-teal" />
                  <span>{item.contact.phoneDisplay}</span>
                </a>
              ) : (
                <span className="text-xs text-muted">Via quote form</span>
              ),
          },
          {
            id: "email",
            label: "Email",
            signatures: activeItems.map(
              (i) => i.contact.emailDisplay ?? "none"
            ),
            renderCell: (item) =>
              item.contact.emailDisplay ? (
                <a
                  href={`mailto:${item.contact.emailDisplay}`}
                  className="inline-flex max-w-full items-center gap-1.5 text-xs font-semibold text-obsidian hover:text-brand"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-teal" />
                  <span className="truncate">{item.contact.emailDisplay}</span>
                </a>
              ) : (
                <span className="text-xs text-muted">Via quote form</span>
              ),
          },
          {
            id: "website",
            label: "Website",
            signatures: activeItems.map(
              (i) => i.contact.websiteUrl ?? "none"
            ),
            renderCell: (item) =>
              item.contact.websiteUrl ? (
                <a
                  href={item.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex max-w-full items-center gap-1.5 text-xs font-semibold text-obsidian hover:text-brand"
                >
                  <Globe className="h-3.5 w-3.5 shrink-0 text-teal" />
                  <span className="truncate">
                    {formatHost(item.contact.websiteUrl)}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-muted" />
                </a>
              ) : (
                <span className="text-xs text-muted">Not listed</span>
              ),
          },
        ],
      },
    ];
  }, [activeItems, expandedPostcodes]);

  const diffCount = React.useMemo(() => {
    if (activeItems.length < 2) return 0;
    let count = 0;
    for (const sec of sections) {
      for (const row of sec.rows) {
        if (new Set(row.signatures).size > 1) count++;
      }
    }
    return count;
  }, [sections, activeItems.length]);

  const multiQuoteHref = React.useMemo(() => {
    const names = activeItems
      .map((i) => i.name.replace(" (Demo Listing)", ""))
      .join(", ");
    const params = new URLSearchParams();
    if (names) {
      params.set("notes", `Comparing shortlisted installers: ${names}`);
    }
    const sharedPostcode = getCommonPostcode(activeItems);
    if (sharedPostcode) {
      params.set("postcode", sharedPostcode);
    }
    return `/request-a-quote?${params.toString()}`;
  }, [activeItems]);

  const emptySlotsCount = Math.max(0, MAX_COMPARE - activeItems.length);
  const canCompare = activeItems.length >= 2;

  return (
    <div className="bg-canvas pb-24">
      {/* Crisp Editorial Top Stage */}
      <div className="border-b border-border bg-white pb-10 pt-1 sm:pb-12 sm:pt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-mint/70 px-3 py-1 text-xs font-bold text-obsidian">
                <Scale className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                <span>Side-by-side installer comparison</span>
              </div>
              <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl">
                Compare UK EV installers
              </h1>
              <p className="mt-3.5 text-sm leading-relaxed text-ink/75 sm:text-base">
                Line up up to 3 electrical contractors to compare verification
                checks, schemes, charger brand compatibility, and postcode
                coverage before requesting quotes.
              </p>
            </div>

            {activeItems.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {canCompare ? (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={differencesOnly}
                    onClick={() => setDifferencesOnly((prev) => !prev)}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-bold transition-colors cursor-pointer",
                      differencesOnly
                        ? "border-obsidian bg-obsidian text-white"
                        : "border-border-strong bg-white text-obsidian hover:border-obsidian"
                    )}
                  >
                    <SlidersHorizontal
                      className={cn(
                        "h-3.5 w-3.5",
                        differencesOnly ? "text-aqua" : "text-teal"
                      )}
                      aria-hidden="true"
                    />
                    <span>Differences only</span>
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] tabular-nums",
                        differencesOnly
                          ? "bg-white/15 text-aqua"
                          : "bg-canvas text-muted"
                      )}
                    >
                      {diffCount}
                    </span>
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border-strong bg-white px-4 text-xs font-bold text-obsidian transition-colors hover:border-obsidian cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal" />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted" />
                      <span>Share comparison</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    clearAll();
                    setDifferencesOnly(false);
                  }}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted transition-colors hover:bg-canvas hover:text-obsidian cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {activeItems.length === 0 ? (
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Primary Action Card */}
            <div className="flex flex-col justify-between rounded-[28px] border border-border bg-white p-8 sm:p-10 lg:col-span-7">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-aqua">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold tracking-tight text-obsidian sm:text-3xl">
                  Start building your shortlist
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink/75 sm:text-base">
                  Pick up to 3 UK EV charger installers directly here, or click{" "}
                  <span className="font-semibold text-obsidian">Compare</span>{" "}
                  on any contractor card while browsing the directory.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPickerState({ open: true, mode: "add", swapIndex: -1 })
                  }
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-obsidian px-6 text-sm font-bold text-white transition-colors hover:bg-forest cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-aqua" aria-hidden="true" />
                  <span>Choose first installer</span>
                </button>

                <Link
                  href="/installers"
                  className="inline-flex h-12 items-center gap-1.5 rounded-full border border-border-strong bg-white px-5 text-sm font-bold text-obsidian transition-colors hover:border-obsidian"
                >
                  <span>Browse full UK directory</span>
                  <ArrowUpRight className="h-4 w-4 text-teal" />
                </Link>
              </div>
            </div>

            {/* Right Quick-Start City Presets */}
            <div className="rounded-[28px] bg-mint p-7 text-obsidian sm:p-9 lg:col-span-5">
              <h2 className="text-lg font-bold tracking-tight text-obsidian">
                Try a live UK city comparison
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-obsidian/75 sm:text-sm">
                Load 3 real contractors from a major UK city in one click to see
                how the comparison table works.
              </p>

              <div className="mt-5 space-y-2.5">
                {SAMPLE_CITY_PRESETS.map((preset) => {
                  const busy = loadingPreset === preset.citySlug;
                  return (
                    <button
                      key={preset.citySlug}
                      type="button"
                      disabled={Boolean(loadingPreset)}
                      onClick={() => handleLoadCityPreset(preset.citySlug)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3.5 text-left transition-colors hover:bg-white cursor-pointer disabled:opacity-60"
                    >
                      <div>
                        <p className="text-sm font-bold text-obsidian">
                          {preset.label}
                        </p>
                        <p className="mt-0.5 text-xs text-obsidian/65">
                          {preset.detail}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                      {busy ? (
                        <span className="sr-only">Loading...</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Sticky Installer Columns Header */}
          <div className="sticky top-16 z-30 border-b border-border bg-white/95 shadow-[0_10px_28px_-22px_rgba(5,25,25,0.28)] backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[200px_repeat(3,minmax(0,1fr))] lg:grid-cols-[230px_repeat(3,minmax(0,1fr))]">
                {/* Left Meta Column (desktop) */}
                <div className="hidden flex-col justify-between md:flex">
                  <div>
                    <p className="text-xs font-bold text-obsidian tabular-nums">
                      Comparing {activeItems.length} of {MAX_COMPARE}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {canCompare
                        ? "Rows with a teal edge highlight differences between contractors."
                        : "Add at least one more installer to compare side by side."}
                    </p>
                  </div>
                  {canCompare ? (
                    <Link
                      href={multiQuoteHref}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand"
                    >
                      <span>Quote all {activeItems.length}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>

                {/* Selected Installer Columns */}
                {activeItems.map((item, idx) => {
                  const cleanName = item.name.replace(" (Demo Listing)", "");
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-canvas/70 p-3.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <Link
                              href={`/installers/${item.slug}`}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-obsidian text-xs font-bold text-aqua"
                              aria-label={cleanName}
                            >
                              {item.monogram}
                            </Link>
                            <div className="min-w-0">
                              <Link
                                href={`/installers/${item.slug}`}
                                className="block truncate text-sm font-bold text-obsidian hover:text-brand"
                              >
                                {cleanName}
                              </Link>
                              <p className="truncate text-[11px] text-muted">
                                {item.cityName}, {item.region}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setPickerState({
                                  open: true,
                                  mode: "swap",
                                  swapIndex: idx,
                                  swappingName: cleanName,
                                })
                              }
                              title={`Swap ${cleanName}`}
                              aria-label={`Swap ${cleanName}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-obsidian hover:text-obsidian cursor-pointer"
                            >
                              <ArrowLeftRight className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeInstaller(item.id)}
                              title={`Remove ${cleanName}`}
                              aria-label={`Remove ${cleanName}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-obsidian hover:text-obsidian cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-2.5">
                          <VerificationBadge
                            verification={item.verification}
                            compact
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <Link
                          href={`/request-a-quote?installer=${item.slug}`}
                          rel="nofollow"
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-full bg-teal px-3 text-xs font-bold text-obsidian transition-colors hover:bg-aqua"
                        >
                          <span>Get quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/installers/${item.slug}`}
                          className="inline-flex h-8 items-center justify-center rounded-full border border-border-strong bg-white px-3 text-xs font-bold text-obsidian transition-colors hover:border-obsidian"
                        >
                          Profile
                        </Link>
                      </div>
                    </div>
                  );
                })}

                {/* Open Slot(s) to Add Another Installer */}
                {Array.from({ length: emptySlotsCount }).map((_, idx) => (
                  <button
                    key={`empty-slot-${idx}`}
                    type="button"
                    onClick={() =>
                      setPickerState({ open: true, mode: "add", swapIndex: -1 })
                    }
                    className="group flex min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-border-strong bg-white p-4 text-center transition-colors hover:border-obsidian hover:bg-canvas cursor-pointer"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-obsidian ring-1 ring-border transition-colors group-hover:bg-obsidian group-hover:text-aqua">
                      <Plus className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold text-obsidian">
                      Add installer
                    </span>
                    <span className="text-[11px] text-muted">
                      Search 5,500+ UK contractors
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison Sections Ledger */}
          <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
            {sections.map((section) => {
              const visibleRows =
                differencesOnly && canCompare
                  ? section.rows.filter(
                      (row) => new Set(row.signatures).size > 1
                    )
                  : section.rows;

              if (visibleRows.length === 0) return null;

              return (
                <section
                  key={section.id}
                  aria-labelledby={`compare-section-${section.id}`}
                  className="overflow-hidden rounded-[26px] border border-border bg-white"
                >
                  <div className="border-b border-border bg-canvas/65 px-5 py-4 sm:px-6">
                    <h2
                      id={`compare-section-${section.id}`}
                      className="text-base font-bold tracking-tight text-obsidian sm:text-lg"
                    >
                      {section.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-muted">
                      {section.subtitle}
                    </p>
                  </div>

                  <div className="divide-y divide-border">
                    {visibleRows.map((row) => {
                      const differs =
                        canCompare && new Set(row.signatures).size > 1;
                      return (
                        <div
                          key={row.id}
                          className={cn(
                            "grid grid-cols-1 gap-3 px-5 py-4 sm:px-6 md:grid-cols-[200px_repeat(3,minmax(0,1fr))] md:items-center lg:grid-cols-[230px_repeat(3,minmax(0,1fr))]",
                            differs && "border-l-[3px] border-l-teal bg-mint/10"
                          )}
                        >
                          {/* Criterion Label */}
                          <div className="pr-2">
                            <p className="text-xs font-bold text-obsidian sm:text-sm">
                              {row.label}
                            </p>
                            {row.sublabel ? (
                              <p className="mt-0.5 text-[11px] leading-snug text-muted">
                                {row.sublabel}
                              </p>
                            ) : null}
                          </div>

                          {/* Installer Cells */}
                          {activeItems.map((item) => {
                            const cleanName = item.name.replace(
                              " (Demo Listing)",
                              ""
                            );
                            return (
                              <div
                                key={`${row.id}-${item.id}`}
                                className="flex flex-col gap-1 rounded-xl border border-border/70 bg-white/80 p-3 md:border-0 md:bg-transparent md:p-0"
                              >
                                <span className="text-[11px] font-bold text-muted md:hidden">
                                  {cleanName}
                                </span>
                                <div>{row.renderCell(item)}</div>
                              </div>
                            );
                          })}

                          {/* Filler columns on desktop when < 3 selected */}
                          {Array.from({ length: emptySlotsCount }).map(
                            (_, idx) => (
                              <div
                                key={`${row.id}-empty-${idx}`}
                                className="hidden md:block"
                                aria-hidden="true"
                              />
                            )
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {differencesOnly && canCompare && diffCount === 0 ? (
              <div className="rounded-[26px] border border-border bg-white p-10 text-center">
                <p className="text-base font-bold text-obsidian">
                  These installers match across every listed attribute
                </p>
                <p className="mt-1.5 text-sm text-muted">
                  Turn off &ldquo;Differences only&rdquo; to see the full
                  side-by-side breakdown, or request quotes to compare pricing
                  and lead times.
                </p>
                <button
                  type="button"
                  onClick={() => setDifferencesOnly(false)}
                  className="mt-4 inline-flex h-10 items-center rounded-full bg-obsidian px-5 text-xs font-bold text-white hover:bg-forest cursor-pointer"
                >
                  Show all rows
                </button>
              </div>
            ) : null}

            {/* Unified Multi-Installer Quote Conversion Band */}
            <section className="rounded-[28px] bg-obsidian p-7 text-white sm:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-aqua">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Free, no-obligation UK quotes
                  </p>
                  <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                    Ready to compare real installation quotes?
                  </h2>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/75">
                    Send one enquiry with your UK postcode and preferred charger.
                    We match your project with up to 3 relevant local installers
                    and never broadcast your details to call centres.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
                  <Link
                    href={multiQuoteHref}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 text-sm font-bold text-obsidian transition-colors hover:bg-aqua"
                  >
                    <span>
                      {activeItems.length > 1
                        ? `Request quotes for all ${activeItems.length}`
                        : "Request a quote"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/installers"
                    className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-white/75 hover:text-white"
                  >
                    <span>Keep browsing UK directory</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </>
      )}

      {/* Inline Live Installer Search Picker */}
      <CompareInstallerPicker
        open={pickerState.open}
        mode={pickerState.mode}
        swappingName={pickerState.swappingName}
        selectedIds={activeItems.map((i) => i.id)}
        onClose={() =>
          setPickerState((prev) => ({ ...prev, open: false }))
        }
        onSelect={(installer) => {
          if (pickerState.mode === "swap" && pickerState.swapIndex >= 0) {
            replaceInstaller(pickerState.swapIndex, installer);
          } else {
            addInstaller(installer);
          }
        }}
      />
    </div>
  );
}
