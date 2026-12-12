"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Database,
  FileCheck2,
  Inbox,
  KeyRound,
  RefreshCw,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface AdminQuoteMatch {
  id: string;
  matchScore: number;
  installer: {
    id: string;
    slug: string;
    name: string;
    cityName: string;
  };
}

interface AdminQuote {
  id: string;
  referenceId: string;
  postcode: string;
  propertyType: string;
  installationType: string;
  preferredBrand: string;
  parkingSituation: string;
  timeframe: string;
  projectNotes: string | null;
  fullName: string;
  email: string;
  phone: string;
  status: string;
  createdAt: string;
  matches: AdminQuoteMatch[];
}

interface AdminRegistration {
  id: string;
  referenceId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  postcodeAreas: string;
  schemeMembership: string;
  schemeRegistrationNumber: string | null;
  ozevAuthorised: string;
  segments: string;
  websiteUrl: string | null;
  status: string;
  approvedInstallerSlug: string | null;
  createdAt: string;
}

interface AdminClaim {
  id: string;
  referenceId: string;
  installerSlug: string;
  claimantName: string;
  roleInCompany: string;
  businessEmail: string;
  verificationNote: string;
  status: string;
  createdAt: string;
  installer: {
    id: string;
    slug: string;
    name: string;
    cityName: string;
    companyClaimed: boolean;
  } | null;
}

interface AdminInstaller {
  id: string;
  slug: string;
  name: string;
  cityName: string;
  region: string;
  isDemoRecord: boolean;
  companyClaimed: boolean;
  companyRegistrationChecked: boolean;
  certificationIndependentlyVerified: boolean;
  contactDetailsConfirmed: boolean;
  isSponsored: boolean;
  lastVerifiedAt: string | null;
  lastUpdatedAt: string;
  certifications: Array<{
    id: string;
    code: string;
    verificationState: string;
  }>;
  _count: {
    quoteMatches: number;
    claims: number;
  };
}

interface OverviewPayload {
  ok: boolean;
  databaseMode: "local-sqlite" | "cloudflare-d1-http";
  counts: {
    installers: number;
    verifiedInstallers: number;
    cities: number;
    quotes: number;
    pendingRegistrations: number;
    pendingClaims: number;
  };
  quotes: AdminQuote[];
  registrations: AdminRegistration[];
  claims: AdminClaim[];
  installers: AdminInstaller[];
}

type AdminTab = "quotes" | "registrations" | "claims" | "installers";

const STORAGE_KEY = "evic_admin_access_key";

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function statusPillClass(status: string): string {
  switch (status) {
    case "approved":
    case "matched":
      return "bg-mint/70 text-obsidian";
    case "contacted":
      return "bg-aqua/35 text-obsidian";
    case "rejected":
    case "closed":
      return "bg-blush text-obsidian";
    default:
      return "bg-canvas text-obsidian ring-1 ring-border";
  }
}

export function AdminDashboard({ keyRequired }: { keyRequired: boolean }) {
  const [adminKey, setAdminKey] = React.useState<string>("");
  const [keyInput, setKeyInput] = React.useState<string>("");
  const [needsAuth, setNeedsAuth] = React.useState<boolean>(keyRequired);
  const [data, setData] = React.useState<OverviewPayload | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<AdminTab>("quotes");
  const [installerSearch, setInstallerSearch] = React.useState<string>("");
  const [busyId, setBusyId] = React.useState<string | null>(null);

  const authHeaders = React.useCallback(
    (overrideKey?: string): HeadersInit => {
      const k = overrideKey ?? adminKey;
      return k
        ? { "Content-Type": "application/json", "x-admin-key": k }
        : { "Content-Type": "application/json" };
    },
    [adminKey]
  );

  const loadOverview = React.useCallback(
    async (overrideKey?: string) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/admin/overview", {
          headers: authHeaders(overrideKey),
          cache: "no-store",
        });
        const json = await res.json();
        if (res.status === 401 && json.requiresKey) {
          setNeedsAuth(true);
          setData(null);
          return;
        }
        if (!res.ok || !json.ok) {
          throw new Error(json.error || "Failed to load admin overview.");
        }
        setNeedsAuth(false);
        setData(json as OverviewPayload);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load data.");
      } finally {
        setLoading(false);
      }
    },
    [authHeaders]
  );

  React.useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem(STORAGE_KEY) || ""
        : "";
    if (saved) {
      setAdminKey(saved);
      setKeyInput(saved);
    }
    void loadOverview(saved);
  }, [loadOverview]);

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = keyInput.trim();
    setAdminKey(trimmed);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, trimmed);
    }
    await loadOverview(trimmed);
  }

  async function updateQuoteStatus(id: string, status: string) {
    setBusyId(id);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/quotes/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setNotice(`Quote status updated to "${status}".`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function reviewRegistration(
    id: string,
    status: "approved" | "rejected"
  ) {
    setBusyId(id);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setNotice(
        status === "approved" && json.approvedInstallerSlug
          ? `Approved and published new listing at /installers/${json.approvedInstallerSlug}.`
          : `Registration marked as ${status}.`
      );
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function reviewClaim(id: string, status: "approved" | "rejected") {
    setBusyId(id);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/claims/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setNotice(
        status === "approved"
          ? "Claim approved — installer marked as claimed & contact confirmed."
          : "Claim rejected."
      );
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function toggleVerification(
    installer: AdminInstaller,
    field:
      | "companyClaimed"
      | "companyRegistrationChecked"
      | "certificationIndependentlyVerified"
      | "contactDetailsConfirmed"
      | "isSponsored"
  ) {
    setBusyId(`${installer.id}:${field}`);
    setNotice(null);
    try {
      const res = await fetch(
        `/api/admin/installers/${installer.id}/verification`,
        {
          method: "PATCH",
          headers: authHeaders(),
          body: JSON.stringify({ [field]: !installer[field] }),
        }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setNotice(`Updated verification settings for ${installer.name}.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusyId(null);
    }
  }

  const filteredInstallers = React.useMemo(() => {
    if (!data) return [];
    const q = installerSearch.trim().toLowerCase();
    if (!q) return data.installers;
    return data.installers.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.cityName.toLowerCase().includes(q) ||
        i.slug.toLowerCase().includes(q)
    );
  }, [data, installerSearch]);

  if (needsAuth) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-[24px] border border-border bg-white p-7 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian text-aqua">
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-obsidian">
            Admin Console Access
          </h1>
          <p className="mt-2 text-sm text-muted">
            Enter your configured <code className="font-mono text-xs">ADMIN_ACCESS_KEY</code> to manage quotes, claims, and verification records.
          </p>
          <form onSubmit={handleUnlock} className="mt-5 space-y-3">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Admin access key"
              required
              className="w-full rounded-xl border border-border-strong bg-canvas px-4 py-2.5 text-sm text-obsidian focus:border-teal focus:outline-none"
            />
            {error ? (
              <p className="text-xs font-medium text-red-600">{error}</p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-full bg-obsidian px-5 py-2.5 text-sm font-semibold text-white hover:bg-forest transition-colors cursor-pointer"
            >
              Unlock console
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-canvas pb-20 pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Console Header */}
        <div className="rounded-[24px] bg-obsidian p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-aqua">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Prisma 7 &middot;{" "}
                  {data?.databaseMode === "cloudflare-d1-http"
                    ? "Cloudflare D1 (SQLite)"
                    : "Local SQLite (Cloudflare D1 ready)"}
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                EVInstallConnect Operations &amp; Verification Console
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-white/75">
                Review live quote enquiries, approve new UK contractor
                applications, verify profile ownership claims, and manage the
                4-tier verification badges stored in SQLite / Cloudflare D1.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void loadOverview()}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={cn("h-3.5 w-3.5", loading && "animate-spin")}
                  aria-hidden="true"
                />
                Refresh
              </button>
              <Link
                href="/installers"
                className="inline-flex items-center gap-1 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
              >
                View directory
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* KPI Strip */}
          {data ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                {
                  label: "Total installers",
                  value: data.counts.installers,
                  sub: `${data.counts.cities} UK cities`,
                },
                {
                  label: "Scheme verified",
                  value: data.counts.verifiedInstallers,
                  sub: "Independently checked",
                },
                {
                  label: "Quote requests",
                  value: data.counts.quotes,
                  sub: "Persisted leads",
                },
                {
                  label: "Pending registrations",
                  value: data.counts.pendingRegistrations,
                  sub: "Awaiting approval",
                },
                {
                  label: "Pending claims",
                  value: data.counts.pendingClaims,
                  sub: "Ownership reviews",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/8 px-4 py-3.5 ring-1 ring-white/10"
                >
                  <p className="text-xs text-white/70">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold text-aqua tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/55">{stat.sub}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Feedback Banners */}
        {notice ? (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-teal/40 bg-mint/45 px-4 py-3 text-sm font-medium text-obsidian">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
              {notice}
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs font-semibold text-obsidian/70 hover:text-obsidian cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {error ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {error}
          </div>
        ) : null}

        {/* Navigation Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Admin management sections"
        >
          {(
            [
              {
                id: "quotes",
                label: "Quote enquiries",
                count: data?.counts.quotes ?? 0,
                icon: Inbox,
              },
              {
                id: "registrations",
                label: "Business registrations",
                count: data?.counts.pendingRegistrations ?? 0,
                icon: Building2,
              },
              {
                id: "claims",
                label: "Profile claims",
                count: data?.counts.pendingClaims ?? 0,
                icon: FileCheck2,
              },
              {
                id: "installers",
                label: "Verification matrix",
                count: data?.counts.installers ?? 0,
                icon: ShieldCheck,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "bg-obsidian text-aqua"
                    : "bg-white text-obsidian ring-1 ring-border hover:bg-mint/40 hover:ring-teal"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] tabular-nums",
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-canvas text-muted"
                  )}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && !data ? (
          <div className="mt-6 rounded-[24px] border border-border bg-white p-12 text-center text-sm text-muted">
            Loading live database records...
          </div>
        ) : null}

        {/* TAB 1: QUOTE ENQUIRIES */}
        {data && activeTab === "quotes" ? (
          <div className="mt-5 space-y-4">
            {data.quotes.length === 0 ? (
              <div className="rounded-[24px] border border-border bg-white p-12 text-center">
                <p className="text-base font-bold text-obsidian">
                  No quote requests submitted yet
                </p>
                <p className="mt-1 text-sm text-muted">
                  Submit a test enquiry on the quote page to see postcode
                  normalisation, deduplication, and weighted installer matching
                  persisted in Prisma.
                </p>
                <Link
                  href="/request-a-quote"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
                >
                  Open quote request form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              data.quotes.map((quote) => (
                <div
                  key={quote.id}
                  className="rounded-[22px] border border-border bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-obsidian px-2.5 py-0.5 font-mono text-[11px] font-semibold text-aqua">
                          {quote.referenceId}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                            statusPillClass(quote.status)
                          )}
                        >
                          {quote.status}
                        </span>
                        <span className="text-xs text-muted">
                          {formatDateTime(quote.createdAt)}
                        </span>
                      </div>
                      <h2 className="mt-2 text-base font-bold text-obsidian">
                        {quote.fullName} &middot;{" "}
                        <span className="tabular-nums text-brand">
                          {quote.postcode}
                        </span>
                      </h2>
                      <p className="mt-0.5 text-xs text-muted">
                        {quote.email} &middot; {quote.phone}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <label
                        htmlFor={`quote-status-${quote.id}`}
                        className="text-xs font-medium text-muted"
                      >
                        Status
                      </label>
                      <select
                        id={`quote-status-${quote.id}`}
                        value={quote.status}
                        disabled={busyId === quote.id}
                        onChange={(e) =>
                          void updateQuoteStatus(quote.id, e.target.value)
                        }
                        className="rounded-full border border-border-strong bg-canvas px-3 py-1.5 text-xs font-semibold text-obsidian focus:border-teal focus:outline-none"
                      >
                        <option value="new">New</option>
                        <option value="matched">Matched</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 rounded-2xl bg-canvas p-4 text-xs sm:grid-cols-4">
                    <div>
                      <span className="text-muted">Installation</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {quote.installationType}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Property &amp; Parking</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {quote.propertyType} / {quote.parkingSituation}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Preferred Brand</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {quote.preferredBrand}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Timeframe</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {quote.timeframe}
                      </p>
                    </div>
                  </div>

                  {quote.projectNotes ? (
                    <p className="mt-3 text-xs leading-relaxed text-ink/80">
                      <strong className="text-obsidian">Notes:</strong>{" "}
                      {quote.projectNotes}
                    </p>
                  ) : null}

                  {quote.matches.length > 0 ? (
                    <div className="mt-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        Matched local installers ({quote.matches.length})
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {quote.matches.map((m) => (
                          <Link
                            key={m.id}
                            href={`/installers/${m.installer.slug}`}
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-mint/35 px-3 py-1 text-xs font-semibold text-obsidian hover:border-teal transition-colors"
                          >
                            <span>
                              {m.installer.name.replace(" (Demo Listing)", "")}
                            </span>
                            <span className="rounded-full bg-obsidian px-1.5 py-0.5 text-[10px] text-aqua tabular-nums">
                              score {m.matchScore}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* TAB 2: BUSINESS REGISTRATIONS */}
        {data && activeTab === "registrations" ? (
          <div className="mt-5 space-y-4">
            {data.registrations.length === 0 ? (
              <div className="rounded-[24px] border border-border bg-white p-12 text-center">
                <p className="text-base font-bold text-obsidian">
                  No contractor applications yet
                </p>
                <p className="mt-1 text-sm text-muted">
                  New applications submitted via For Installers appear here and
                  can be approved directly into the live directory.
                </p>
                <Link
                  href="/for-installers#register"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
                >
                  Open registration form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              data.registrations.map((reg) => (
                <div
                  key={reg.id}
                  className="rounded-[22px] border border-border bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-obsidian px-2.5 py-0.5 font-mono text-[11px] font-semibold text-aqua">
                          {reg.referenceId}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                            statusPillClass(reg.status)
                          )}
                        >
                          {reg.status}
                        </span>
                        <span className="text-xs text-muted">
                          {formatDateTime(reg.createdAt)}
                        </span>
                      </div>
                      <h2 className="mt-2 text-base font-bold text-obsidian">
                        {reg.companyName}
                      </h2>
                      <p className="mt-0.5 text-xs text-muted">
                        {reg.contactName} &middot; {reg.email} &middot;{" "}
                        {reg.phone}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {reg.approvedInstallerSlug ? (
                        <Link
                          href={`/installers/${reg.approvedInstallerSlug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-teal bg-mint/45 px-3.5 py-1.5 text-xs font-semibold text-obsidian hover:bg-mint transition-colors"
                        >
                          View published profile
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}

                      {reg.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            disabled={busyId === reg.id}
                            onClick={() =>
                              void reviewRegistration(reg.id, "approved")
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-obsidian px-4 py-1.5 text-xs font-semibold text-aqua hover:bg-forest transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Approve &amp; publish
                          </button>
                          <button
                            type="button"
                            disabled={busyId === reg.id}
                            onClick={() =>
                              void reviewRegistration(reg.id, "rejected")
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-blush px-4 py-1.5 text-xs font-semibold text-obsidian hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 rounded-2xl bg-canvas p-4 text-xs sm:grid-cols-4">
                    <div>
                      <span className="text-muted">City &amp; Postcodes</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {reg.city} ({reg.postcodeAreas})
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Electrical Scheme</span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {reg.schemeMembership}
                        {reg.schemeRegistrationNumber
                          ? ` #${reg.schemeRegistrationNumber}`
                          : ""}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">OZEV Authorised</span>
                      <p className="mt-0.5 font-semibold capitalize text-obsidian">
                        {reg.ozevAuthorised}
                      </p>
                    </div>
                    <div>
                      <span className="text-muted">Sector</span>
                      <p className="mt-0.5 font-semibold capitalize text-obsidian">
                        {reg.segments}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* TAB 3: PROFILE CLAIMS */}
        {data && activeTab === "claims" ? (
          <div className="mt-5 space-y-4">
            {data.claims.length === 0 ? (
              <div className="rounded-[24px] border border-border bg-white p-12 text-center">
                <p className="text-base font-bold text-obsidian">
                  No profile ownership claims submitted yet
                </p>
                <p className="mt-1 text-sm text-muted">
                  Claims submitted via For Installers or individual profile
                  pages appear here for verification approval.
                </p>
                <Link
                  href="/for-installers#claim"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-5 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
                >
                  Open claim form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              data.claims.map((claim) => (
                <div
                  key={claim.id}
                  className="rounded-[22px] border border-border bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-obsidian px-2.5 py-0.5 font-mono text-[11px] font-semibold text-aqua">
                          {claim.referenceId}
                        </span>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                            statusPillClass(claim.status)
                          )}
                        >
                          {claim.status}
                        </span>
                        <span className="text-xs text-muted">
                          {formatDateTime(claim.createdAt)}
                        </span>
                      </div>
                      <h2 className="mt-2 text-base font-bold text-obsidian">
                        {claim.installer?.name ?? claim.installerSlug}
                      </h2>
                      <p className="mt-0.5 text-xs text-muted">
                        Claimant: {claim.claimantName} ({claim.roleInCompany})
                        &middot; {claim.businessEmail}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {claim.installer ? (
                        <Link
                          href={`/installers/${claim.installer.slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-white px-3.5 py-1.5 text-xs font-semibold text-obsidian hover:border-teal transition-colors"
                        >
                          View listing
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : null}

                      {claim.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            disabled={busyId === claim.id}
                            onClick={() =>
                              void reviewClaim(claim.id, "approved")
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-obsidian px-4 py-1.5 text-xs font-semibold text-aqua hover:bg-forest transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Approve claim
                          </button>
                          <button
                            type="button"
                            disabled={busyId === claim.id}
                            onClick={() =>
                              void reviewClaim(claim.id, "rejected")
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-blush px-4 py-1.5 text-xs font-semibold text-obsidian hover:bg-red-100 transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 rounded-2xl bg-canvas p-4 text-xs leading-relaxed text-ink/85">
                    <strong className="text-obsidian">
                      Verification note:
                    </strong>{" "}
                    {claim.verificationNote}
                  </p>
                </div>
              ))
            )}
          </div>
        ) : null}

        {/* TAB 4: VERIFICATION MATRIX */}
        {data && activeTab === "installers" ? (
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={installerSearch}
                  onChange={(e) => setInstallerSearch(e.target.value)}
                  placeholder="Filter installers by name, city, or slug..."
                  className="w-full rounded-full border border-border bg-canvas py-2 pl-9 pr-4 text-xs text-obsidian focus:border-teal focus:outline-none"
                />
              </div>
              <p className="text-xs text-muted">
                Click any check pill to persist immediately to SQLite / D1.
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {filteredInstallers.map((installer) => (
                <div
                  key={installer.id}
                  className="flex flex-col justify-between gap-4 rounded-[20px] border border-border bg-white p-5 lg:flex-row lg:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/installers/${installer.slug}`}
                        className="text-sm font-bold text-obsidian hover:text-brand transition-colors"
                      >
                        {installer.name}
                      </Link>
                      {installer.isDemoRecord ? (
                        <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-medium text-muted ring-1 ring-border">
                          Demo
                        </span>
                      ) : (
                        <span className="rounded-full bg-aqua/25 px-2 py-0.5 text-[10px] font-semibold text-obsidian">
                          Live
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      {installer.cityName}, {installer.region} &middot;{" "}
                      {installer._count.quoteMatches} matched quotes &middot;
                      Updated {installer.lastUpdatedAt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        { key: "companyClaimed", label: "Claimed" },
                        {
                          key: "companyRegistrationChecked",
                          label: "Reg. checked",
                        },
                        {
                          key: "certificationIndependentlyVerified",
                          label: "Scheme verified",
                        },
                        {
                          key: "contactDetailsConfirmed",
                          label: "Contact confirmed",
                        },
                        { key: "isSponsored", label: "Sponsored" },
                      ] as const
                    ).map((check) => {
                      const active = installer[check.key];
                      const isBusy =
                        busyId === `${installer.id}:${check.key}`;
                      return (
                        <button
                          key={check.key}
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void toggleVerification(installer, check.key)
                          }
                          aria-pressed={active}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50",
                            check.key === "isSponsored"
                              ? active
                                ? "bg-obsidian text-aqua"
                                : "bg-canvas text-muted ring-1 ring-border hover:ring-obsidian"
                              : active
                                ? "bg-mint/70 text-obsidian ring-1 ring-teal/50"
                                : "bg-blush/85 text-obsidian/70 hover:bg-blush"
                          )}
                        >
                          <Check
                            className={cn(
                              "h-3 w-3",
                              active ? "opacity-100" : "opacity-30"
                            )}
                            aria-hidden="true"
                          />
                          {check.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
