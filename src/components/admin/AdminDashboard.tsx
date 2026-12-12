"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronRight,
  Database,
  FileCheck2,
  Inbox,
  KeyRound,
  LayoutGrid,
  Menu,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
  Zap,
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

type AdminSection =
  | "overview"
  | "quotes"
  | "registrations"
  | "claims"
  | "verification";

const STORAGE_KEY = "evic_admin_access_key";

const SECTION_META: Record<
  AdminSection,
  { label: string; subtitle: string }
> = {
  overview: {
    label: "Overview",
    subtitle: "Live directory counts, recent enquiries, and pending review queues.",
  },
  quotes: {
    label: "Quote enquiries",
    subtitle: "Inspect postcode-matched customer enquiries and track follow-up status.",
  },
  registrations: {
    label: "Registrations",
    subtitle: "Review UK electrical contractor applications and publish approved listings.",
  },
  claims: {
    label: "Profile claims",
    subtitle: "Verify business ownership requests linked to directory listings.",
  },
  verification: {
    label: "Verification",
    subtitle: "Toggle independent four-part verification checks and sponsored flags.",
  },
};

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusTag({ status }: { status: string }) {
  const styles: Record<string, string> = {
    approved: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    matched: "bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]",
    contacted: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    pending: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
    new: "bg-[#F3F4EF] text-[#1D1F27] border-[#D0D1C9]",
    rejected: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
    closed: "bg-[#F3F4EF] text-[#5F636E] border-[#E5E7E0]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium capitalize border",
        styles[status] ?? styles.new
      )}
    >
      {status}
    </span>
  );
}

function TactileSwitch({
  checked,
  disabled,
  label,
  accent = "orange",
  onToggle,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  accent?: "orange" | "ink";
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors cursor-pointer disabled:opacity-45",
        checked
          ? accent === "ink"
            ? "border-[#1D1F27] bg-[#1D1F27]"
            : "border-[#D94500] bg-[#F54E00]"
          : "border-[#C8C9C0] bg-[#E5E7E0]"
      )}
    >
      <span
        className={cn(
          "inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform",
          checked ? "translate-x-[18px]" : "translate-x-[2px]"
        )}
      />
    </button>
  );
}

export function AdminDashboard({ keyRequired }: { keyRequired: boolean }) {
  const [adminKey, setAdminKey] = React.useState<string>("");
  const [keyInput, setKeyInput] = React.useState<string>("");
  const [needsAuth, setNeedsAuth] = React.useState<boolean>(keyRequired);
  const [data, setData] = React.useState<OverviewPayload | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);
  const [section, setSection] = React.useState<AdminSection>("overview");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [expandedQuoteId, setExpandedQuoteId] = React.useState<string | null>(
    null
  );
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = React.useState<boolean>(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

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
          throw new Error(json.error || "Unable to load admin records.");
        }
        setNeedsAuth(false);
        setData(json as OverviewPayload);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to reach admin API."
        );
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

  // PostHog-style Cmd/Ctrl+K or / quick filter focus
  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  React.useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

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
    try {
      const res = await fetch(`/api/admin/quotes/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(`Quote status saved as ${status}.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Quote update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function reviewRegistration(
    id: string,
    status: "approved" | "rejected"
  ) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(
        status === "approved" && json.approvedInstallerSlug
          ? `Published /installers/${json.approvedInstallerSlug}.`
          : `Registration ${status}.`
      );
      await loadOverview();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration update failed."
      );
    } finally {
      setBusyId(null);
    }
  }

  async function reviewClaim(id: string, status: "approved" | "rejected") {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/claims/${id}`, {
        method: "PATCH",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(
        status === "approved"
          ? "Claim approved and installer marked claimed."
          : "Claim rejected."
      );
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Claim update failed.");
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
      setToast(`Saved verification update for ${installer.name.replace(" (Demo Listing)", "")}.`);
      await loadOverview();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification update failed."
      );
    } finally {
      setBusyId(null);
    }
  }

  const q = searchQuery.trim().toLowerCase();

  const filteredQuotes = React.useMemo(() => {
    if (!data) return [];
    if (!q) return data.quotes;
    return data.quotes.filter(
      (item) =>
        item.referenceId.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.postcode.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.installationType.toLowerCase().includes(q)
    );
  }, [data, q]);

  const filteredRegistrations = React.useMemo(() => {
    if (!data) return [];
    if (!q) return data.registrations;
    return data.registrations.filter(
      (item) =>
        item.companyName.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.schemeMembership.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q)
    );
  }, [data, q]);

  const filteredClaims = React.useMemo(() => {
    if (!data) return [];
    if (!q) return data.claims;
    return data.claims.filter(
      (item) =>
        item.installerSlug.toLowerCase().includes(q) ||
        item.claimantName.toLowerCase().includes(q) ||
        item.businessEmail.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q)
    );
  }, [data, q]);

  const filteredInstallers = React.useMemo(() => {
    if (!data) return [];
    if (!q) return data.installers;
    return data.installers.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.cityName.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
    );
  }, [data, q]);

  if (needsAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F4EF] px-4">
        <div className="w-full max-w-sm rounded-md border border-[#D0D1C9] bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1D1F27]">
            <span className="flex h-7 w-7 items-center justify-center rounded border border-[#D0D1C9] bg-[#F3F4EF]">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>EVInstallConnect Admin</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5F636E]">
            Enter the configured{" "}
            <code className="rounded bg-[#F3F4EF] px-1 py-0.5 text-[11px] text-[#1D1F27]">
              ADMIN_ACCESS_KEY
            </code>{" "}
            to open the operations workbench.
          </p>
          <form onSubmit={handleUnlock} className="mt-4 space-y-3">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Access key"
              required
              className="w-full rounded border border-[#D0D1C9] bg-white px-3 py-2 text-xs text-[#1D1F27] focus:border-[#F54E00] focus:outline-none"
            />
            {error ? (
              <p className="text-xs text-[#B91C1C]">{error}</p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded border border-[#D94500] bg-[#F54E00] px-3 py-2 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
            >
              Unlock workbench
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems: Array<{
    id: AdminSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    {
      id: "quotes",
      label: "Quote enquiries",
      icon: Inbox,
      badge: data?.counts.quotes,
    },
    {
      id: "registrations",
      label: "Registrations",
      icon: Building2,
      badge: data?.counts.pendingRegistrations,
    },
    {
      id: "claims",
      label: "Profile claims",
      icon: FileCheck2,
      badge: data?.counts.pendingClaims,
    },
    {
      id: "verification",
      label: "Verification",
      icon: ShieldCheck,
      badge: data?.counts.installers,
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#F3F4EF] p-3">
      <div>
        {/* Workspace Brand Header */}
        <div className="flex items-center justify-between px-2 py-1.5">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-bold tracking-tight text-[#1D1F27]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded border border-[#1D1F27] bg-[#1D1F27] text-white">
              <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
            <span>EVInstallConnect</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded p-1 text-[#5F636E] hover:bg-[#E5E7E0] lg:hidden cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4">
          <p className="px-2 text-[11px] font-medium text-[#5F636E]">
            Operations
          </p>
          <nav className="mt-1 space-y-0.5" aria-label="Admin sections">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setMobileNavOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer",
                    active
                      ? "bg-white font-semibold text-[#1D1F27] shadow-[inset_0_0_0_1px_#D0D1C9]"
                      : "font-medium text-[#474B54] hover:bg-[#E8E9E2] hover:text-[#1D1F27]"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5",
                        active ? "text-[#F54E00]" : "text-[#5F636E]"
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined ? (
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[11px] tabular-nums",
                        active
                          ? "bg-[#F3F4EF] font-semibold text-[#1D1F27]"
                          : "text-[#5F636E]"
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-t border-[#E5E7E0] pt-4">
          <p className="px-2 text-[11px] font-medium text-[#5F636E]">
            Datastore
          </p>
          <div className="mt-1.5 rounded border border-[#E5E7E0] bg-white px-2.5 py-2 text-xs">
            <div className="flex items-center gap-1.5 font-medium text-[#1D1F27]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              <span>
                {data?.databaseMode === "cloudflare-d1-http"
                  ? "Cloudflare D1"
                  : "Local SQLite"}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#5F636E]">
              Prisma 7 · D1 adapter ready
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="space-y-1 border-t border-[#E5E7E0] pt-3">
        <Link
          href="/installers"
          className="flex items-center justify-between rounded px-2.5 py-1.5 text-xs font-medium text-[#474B54] hover:bg-[#E8E9E2] hover:text-[#1D1F27] transition-colors"
        >
          <span>Open directory</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#5F636E]" />
        </Link>
        <Link
          href="/request-a-quote"
          className="flex items-center justify-between rounded px-2.5 py-1.5 text-xs font-medium text-[#474B54] hover:bg-[#E8E9E2] hover:text-[#1D1F27] transition-colors"
        >
          <span>Test quote form</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#5F636E]" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F3F4EF] text-[#1D1F27]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-56 shrink-0 border-r border-[#E5E7E0] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-60 border-r border-[#D0D1C9] shadow-lg">
            {sidebarContent}
          </div>
          <button
            type="button"
            aria-label="Dismiss navigation overlay"
            className="flex-1 bg-[#1D1F27]/30"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      ) : null}

      {/* Main Workbench Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Slim Breadcrumb + Utility Bar */}
        <header className="sticky top-0 z-20 flex h-12 items-center justify-between gap-3 border-b border-[#E5E7E0] bg-[#F3F4EF]/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded border border-[#D0D1C9] bg-white p-1.5 text-[#1D1F27] lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-3.5 w-3.5" />
            </button>
            <span className="text-[#5F636E]">Admin</span>
            <span className="text-[#C8C9C0]">/</span>
            <span className="font-semibold text-[#1D1F27]">
              {SECTION_META[section].label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5F636E]"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter rows..."
                className="h-8 w-52 rounded border border-[#D0D1C9] bg-white pl-8 pr-11 text-xs text-[#1D1F27] placeholder:text-[#868A94] focus:border-[#F54E00] focus:outline-none"
              />
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[#E5E7E0] bg-[#F3F4EF] px-1 text-[10px] font-medium text-[#5F636E]">
                ⌘K
              </kbd>
            </div>

            <button
              type="button"
              onClick={() => void loadOverview()}
              disabled={loading}
              className="inline-flex h-8 items-center gap-1.5 rounded border border-[#D0D1C9] bg-white px-3 text-xs font-semibold text-[#1D1F27] shadow-[0_2px_0_0_#D0D1C9] hover:bg-[#FAFBF8] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={cn("h-3 w-3", loading && "animate-spin")}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Workbench Content Body */}
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6">
          {/* Minimal Page Heading */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E7E0] pb-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#1D1F27]">
                {SECTION_META[section].label}
              </h1>
              <p className="mt-0.5 text-xs text-[#5F636E]">
                {SECTION_META[section].subtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded border border-[#E5E7E0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#474B54]">
              <Database className="h-3 w-3 text-[#F54E00]" aria-hidden="true" />
              <span>
                {data?.databaseMode === "cloudflare-d1-http"
                  ? "Cloudflare D1 HTTP"
                  : "SQLite · prisma/dev.db"}
              </span>
            </div>
          </div>

          {/* Inline Notification / Error */}
          {toast ? (
            <div className="mt-4 flex items-center justify-between rounded border border-[#BBF7D0] bg-[#F0FDF4] px-3.5 py-2 text-xs font-medium text-[#166534]">
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-[#166534]/70 hover:text-[#166534] cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}

          {error ? (
            <div className="mt-4 rounded border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-medium text-[#991B1B]">
              {error}
            </div>
          ) : null}

          {/* Unified Flat Metric Strip */}
          {data ? (
            <div className="mt-5 grid grid-cols-2 divide-x divide-y divide-[#E5E7E0] overflow-hidden rounded-md border border-[#E5E7E0] bg-white sm:grid-cols-5 sm:divide-y-0">
              {[
                {
                  label: "Installers",
                  value: data.counts.installers,
                  note: `${data.counts.cities} UK cities`,
                  target: "verification" as AdminSection,
                },
                {
                  label: "Scheme verified",
                  value: data.counts.verifiedInstallers,
                  note: `${Math.round(
                    (data.counts.verifiedInstallers /
                      Math.max(1, data.counts.installers)) *
                      100
                  )}% of directory`,
                  target: "verification" as AdminSection,
                },
                {
                  label: "Quote enquiries",
                  value: data.counts.quotes,
                  note: "Persisted leads",
                  target: "quotes" as AdminSection,
                },
                {
                  label: "Pending registrations",
                  value: data.counts.pendingRegistrations,
                  note: "Contractor queue",
                  target: "registrations" as AdminSection,
                },
                {
                  label: "Pending claims",
                  value: data.counts.pendingClaims,
                  note: "Ownership queue",
                  target: "claims" as AdminSection,
                },
              ].map((metric) => (
                <button
                  key={metric.label}
                  type="button"
                  onClick={() => setSection(metric.target)}
                  className="px-4 py-3 text-left hover:bg-[#FAFBF8] transition-colors cursor-pointer"
                >
                  <p className="text-[11px] font-medium text-[#5F636E]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-[#1D1F27] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#868A94]">
                    {metric.note}
                  </p>
                </button>
              ))}
            </div>
          ) : null}

          {/* Mobile Search Input */}
          <div className="mt-4 sm:hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter rows..."
              className="h-9 w-full rounded border border-[#D0D1C9] bg-white px-3 text-xs text-[#1D1F27] focus:border-[#F54E00] focus:outline-none"
            />
          </div>

          {loading && !data ? (
            <div className="mt-6 rounded-md border border-[#E5E7E0] bg-white p-10 text-center text-xs text-[#5F636E]">
              Loading database records...
            </div>
          ) : null}

          {/* SECTION: OVERVIEW */}
          {data && section === "overview" ? (
            <div className="mt-5 grid gap-5 lg:grid-cols-12">
              {/* Recent Quotes Mini-Table */}
              <div className="overflow-hidden rounded-md border border-[#E5E7E0] bg-white lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#E5E7E0] px-4 py-2.5">
                  <h2 className="text-xs font-semibold text-[#1D1F27]">
                    Recent quote enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSection("quotes")}
                    className="text-xs font-medium text-[#F54E00] hover:underline cursor-pointer"
                  >
                    View all
                  </button>
                </div>
                {data.quotes.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-xs font-medium text-[#1D1F27]">
                      No quote requests yet
                    </p>
                    <p className="mt-1 text-xs text-[#5F636E]">
                      Submit an enquiry from the quote form to test postcode
                      matching and SQLite storage.
                    </p>
                    <Link
                      href="/request-a-quote"
                      className="mt-3 inline-flex items-center gap-1 rounded border border-[#D94500] bg-[#F54E00] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800] active:translate-y-[1px] active:shadow-none"
                    >
                      Open quote form
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#E5E7E0] bg-[#FAFBF8] text-[11px] font-medium text-[#5F636E]">
                        <tr>
                          <th className="px-4 py-2">Reference</th>
                          <th className="px-4 py-2">Customer</th>
                          <th className="px-4 py-2">Postcode</th>
                          <th className="px-4 py-2">Matches</th>
                          <th className="px-4 py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7E0]">
                        {data.quotes.slice(0, 6).map((quote) => (
                          <tr
                            key={quote.id}
                            className="hover:bg-[#FAFBF8] transition-colors"
                          >
                            <td className="px-4 py-2.5 font-mono text-[11px] text-[#474B54]">
                              {quote.referenceId}
                            </td>
                            <td className="px-4 py-2.5 font-medium text-[#1D1F27]">
                              {quote.fullName}
                            </td>
                            <td className="px-4 py-2.5 font-medium tabular-nums text-[#1D1F27]">
                              {quote.postcode}
                            </td>
                            <td className="px-4 py-2.5 tabular-nums text-[#5F636E]">
                              {quote.matches.length}
                            </td>
                            <td className="px-4 py-2.5">
                              <StatusTag status={quote.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Action Queues Panel */}
              <div className="space-y-5 lg:col-span-5">
                <div className="overflow-hidden rounded-md border border-[#E5E7E0] bg-white">
                  <div className="flex items-center justify-between border-b border-[#E5E7E0] px-4 py-2.5">
                    <h2 className="text-xs font-semibold text-[#1D1F27]">
                      Review queues
                    </h2>
                  </div>
                  <div className="divide-y divide-[#E5E7E0]">
                    <div className="flex items-center justify-between px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-[#1D1F27]">
                          Contractor registrations
                        </p>
                        <p className="text-[11px] text-[#5F636E]">
                          {data.counts.pendingRegistrations} pending approval
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSection("registrations")}
                        className="rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D1F27] shadow-[0_2px_0_0_#D0D1C9] hover:bg-[#FAFBF8] active:translate-y-[1px] active:shadow-none cursor-pointer"
                      >
                        Review
                      </button>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-[#1D1F27]">
                          Profile ownership claims
                        </p>
                        <p className="text-[11px] text-[#5F636E]">
                          {data.counts.pendingClaims} pending verification
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSection("claims")}
                        className="rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D1F27] shadow-[0_2px_0_0_#D0D1C9] hover:bg-[#FAFBF8] active:translate-y-[1px] active:shadow-none cursor-pointer"
                      >
                        Review
                      </button>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-[#1D1F27]">
                          Four-part verification matrix
                        </p>
                        <p className="text-[11px] text-[#5F636E]">
                          {data.counts.verifiedInstallers} of{" "}
                          {data.counts.installers} scheme-verified
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSection("verification")}
                        className="rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#1D1F27] shadow-[0_2px_0_0_#D0D1C9] hover:bg-[#FAFBF8] active:translate-y-[1px] active:shadow-none cursor-pointer"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* SECTION: QUOTES TABLE */}
          {data && section === "quotes" ? (
            <div className="mt-5 overflow-hidden rounded-md border border-[#E5E7E0] bg-white">
              {filteredQuotes.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-xs font-semibold text-[#1D1F27]">
                    No matching quote enquiries
                  </p>
                  <p className="mt-1 text-xs text-[#5F636E]">
                    Submit a quote enquiry or clear your search filter.
                  </p>
                  <Link
                    href="/request-a-quote"
                    className="mt-3 inline-flex items-center gap-1 rounded border border-[#D94500] bg-[#F54E00] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800]"
                  >
                    Open quote form
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E5E7E0] bg-[#FAFBF8] text-[11px] font-medium text-[#5F636E]">
                      <tr>
                        <th className="w-8 px-3 py-2.5" />
                        <th className="px-3 py-2.5">Reference</th>
                        <th className="px-3 py-2.5">Customer</th>
                        <th className="px-3 py-2.5">Postcode</th>
                        <th className="px-3 py-2.5">Installation</th>
                        <th className="px-3 py-2.5">Matched</th>
                        <th className="px-3 py-2.5">Submitted</th>
                        <th className="px-3 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7E0]">
                      {filteredQuotes.map((quote) => {
                        const expanded = expandedQuoteId === quote.id;
                        return (
                          <React.Fragment key={quote.id}>
                            <tr className="hover:bg-[#FAFBF8] transition-colors">
                              <td className="px-3 py-2.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedQuoteId(
                                      expanded ? null : quote.id
                                    )
                                  }
                                  className="rounded p-0.5 text-[#5F636E] hover:bg-[#E5E7E0] hover:text-[#1D1F27] cursor-pointer"
                                  aria-label={
                                    expanded
                                      ? "Collapse quote details"
                                      : "Expand quote details"
                                  }
                                >
                                  {expanded ? (
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronRight className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              </td>
                              <td className="px-3 py-2.5 font-mono text-[11px] text-[#474B54]">
                                {quote.referenceId}
                              </td>
                              <td className="px-3 py-2.5">
                                <p className="font-semibold text-[#1D1F27]">
                                  {quote.fullName}
                                </p>
                                <p className="text-[11px] text-[#5F636E]">
                                  {quote.email}
                                </p>
                              </td>
                              <td className="px-3 py-2.5 font-semibold tabular-nums text-[#1D1F27]">
                                {quote.postcode}
                              </td>
                              <td className="px-3 py-2.5 text-[#474B54]">
                                {quote.installationType}
                              </td>
                              <td className="px-3 py-2.5 tabular-nums text-[#474B54]">
                                {quote.matches.length}
                              </td>
                              <td className="px-3 py-2.5 tabular-nums text-[#5F636E]">
                                {formatShortDate(quote.createdAt)}
                              </td>
                              <td className="px-3 py-2.5">
                                <select
                                  aria-label={`Status for ${quote.referenceId}`}
                                  value={quote.status}
                                  disabled={busyId === quote.id}
                                  onChange={(e) =>
                                    void updateQuoteStatus(
                                      quote.id,
                                      e.target.value
                                    )
                                  }
                                  className="rounded border border-[#D0D1C9] bg-white px-2 py-1 text-xs font-medium text-[#1D1F27] focus:border-[#F54E00] focus:outline-none"
                                >
                                  <option value="new">New</option>
                                  <option value="matched">Matched</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="closed">Closed</option>
                                </select>
                              </td>
                            </tr>
                            {expanded ? (
                              <tr className="bg-[#FAFBF8]">
                                <td colSpan={8} className="px-6 py-4">
                                  <div className="grid gap-4 text-xs sm:grid-cols-4">
                                    <div>
                                      <p className="text-[11px] text-[#5F636E]">
                                        Phone
                                      </p>
                                      <p className="mt-0.5 font-medium text-[#1D1F27]">
                                        {quote.phone}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] text-[#5F636E]">
                                        Property &amp; parking
                                      </p>
                                      <p className="mt-0.5 font-medium text-[#1D1F27]">
                                        {quote.propertyType} ·{" "}
                                        {quote.parkingSituation}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] text-[#5F636E]">
                                        Preferred charger
                                      </p>
                                      <p className="mt-0.5 font-medium text-[#1D1F27]">
                                        {quote.preferredBrand}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] text-[#5F636E]">
                                        Timeframe
                                      </p>
                                      <p className="mt-0.5 font-medium text-[#1D1F27]">
                                        {quote.timeframe}
                                      </p>
                                    </div>
                                  </div>
                                  {quote.projectNotes ? (
                                    <p className="mt-3 border-t border-[#E5E7E0] pt-3 text-xs text-[#474B54]">
                                      <span className="font-semibold text-[#1D1F27]">
                                        Notes:{" "}
                                      </span>
                                      {quote.projectNotes}
                                    </p>
                                  ) : null}
                                  {quote.matches.length > 0 ? (
                                    <div className="mt-3 border-t border-[#E5E7E0] pt-3">
                                      <p className="text-[11px] font-medium text-[#5F636E]">
                                        Matched local installers
                                      </p>
                                      <div className="mt-1.5 flex flex-wrap gap-2">
                                        {quote.matches.map((m) => (
                                          <Link
                                            key={m.id}
                                            href={`/installers/${m.installer.slug}`}
                                            className="inline-flex items-center gap-1.5 rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-medium text-[#1D1F27] hover:border-[#F54E00]"
                                          >
                                            <span>
                                              {m.installer.name.replace(
                                                " (Demo Listing)",
                                                ""
                                              )}
                                            </span>
                                            <span className="rounded bg-[#F3F4EF] px-1.5 py-0.5 font-mono text-[10px] text-[#5F636E]">
                                              {m.matchScore}
                                            </span>
                                          </Link>
                                        ))}
                                      </div>
                                    </div>
                                  ) : null}
                                </td>
                              </tr>
                            ) : null}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {/* SECTION: REGISTRATIONS TABLE */}
          {data && section === "registrations" ? (
            <div className="mt-5 overflow-hidden rounded-md border border-[#E5E7E0] bg-white">
              {filteredRegistrations.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-xs font-semibold text-[#1D1F27]">
                    No contractor applications yet
                  </p>
                  <p className="mt-1 text-xs text-[#5F636E]">
                    Submitted applications can be approved here to publish live
                    listings into the directory.
                  </p>
                  <Link
                    href="/for-installers#register"
                    className="mt-3 inline-flex items-center gap-1 rounded border border-[#D94500] bg-[#F54E00] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800]"
                  >
                    Open registration form
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E5E7E0] bg-[#FAFBF8] text-[11px] font-medium text-[#5F636E]">
                      <tr>
                        <th className="px-4 py-2.5">Company</th>
                        <th className="px-4 py-2.5">Location</th>
                        <th className="px-4 py-2.5">Scheme</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7E0]">
                      {filteredRegistrations.map((reg) => (
                        <tr
                          key={reg.id}
                          className="hover:bg-[#FAFBF8] transition-colors"
                        >
                          <td className="px-4 py-3">
                            <p className="font-semibold text-[#1D1F27]">
                              {reg.companyName}
                            </p>
                            <p className="text-[11px] text-[#5F636E]">
                              {reg.contactName} · {reg.email}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-[#474B54]">
                            <p className="font-medium text-[#1D1F27]">
                              {reg.city}
                            </p>
                            <p className="text-[11px] tabular-nums text-[#5F636E]">
                              {reg.postcodeAreas}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-[#474B54]">
                            <p className="font-medium text-[#1D1F27]">
                              {reg.schemeMembership}
                              {reg.schemeRegistrationNumber
                                ? ` #${reg.schemeRegistrationNumber}`
                                : ""}
                            </p>
                            <p className="text-[11px] text-[#5F636E]">
                              OZEV: {reg.ozevAuthorised} · {reg.segments}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <StatusTag status={reg.status} />
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              {reg.approvedInstallerSlug ? (
                                <Link
                                  href={`/installers/${reg.approvedInstallerSlug}`}
                                  className="inline-flex items-center gap-1 rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-medium text-[#1D1F27] hover:border-[#F54E00]"
                                >
                                  Open listing
                                  <ArrowUpRight className="h-3 w-3" />
                                </Link>
                              ) : null}
                              {reg.status === "pending" ? (
                                <>
                                  <button
                                    type="button"
                                    disabled={busyId === reg.id}
                                    onClick={() =>
                                      void reviewRegistration(
                                        reg.id,
                                        "approved"
                                      )
                                    }
                                    className="rounded border border-[#D94500] bg-[#F54E00] px-2.5 py-1 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800] active:translate-y-[1px] active:shadow-none cursor-pointer disabled:opacity-50"
                                  >
                                    Approve &amp; publish
                                  </button>
                                  <button
                                    type="button"
                                    disabled={busyId === reg.id}
                                    onClick={() =>
                                      void reviewRegistration(
                                        reg.id,
                                        "rejected"
                                      )
                                    }
                                    className="rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#991B1B] shadow-[0_2px_0_0_#D0D1C9] active:translate-y-[1px] active:shadow-none cursor-pointer disabled:opacity-50"
                                  >
                                    Reject
                                  </button>
                                </>
                              ) : null}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {/* SECTION: PROFILE CLAIMS TABLE */}
          {data && section === "claims" ? (
            <div className="mt-5 overflow-hidden rounded-md border border-[#E5E7E0] bg-white">
              {filteredClaims.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-xs font-semibold text-[#1D1F27]">
                    No ownership claims submitted yet
                  </p>
                  <p className="mt-1 text-xs text-[#5F636E]">
                    Profile ownership requests submitted on For Installers
                    appear here for review.
                  </p>
                  <Link
                    href="/for-installers#claim"
                    className="mt-3 inline-flex items-center gap-1 rounded border border-[#D94500] bg-[#F54E00] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800]"
                  >
                    Open claim form
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E5E7E0] bg-[#FAFBF8] text-[11px] font-medium text-[#5F636E]">
                      <tr>
                        <th className="px-4 py-2.5">Target listing</th>
                        <th className="px-4 py-2.5">Claimant</th>
                        <th className="px-4 py-2.5">Verification note</th>
                        <th className="px-4 py-2.5">Status</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7E0]">
                      {filteredClaims.map((claim) => (
                        <tr
                          key={claim.id}
                          className="hover:bg-[#FAFBF8] transition-colors"
                        >
                          <td className="px-4 py-3">
                            {claim.installer ? (
                              <Link
                                href={`/installers/${claim.installer.slug}`}
                                className="font-semibold text-[#1D1F27] hover:text-[#F54E00]"
                              >
                                {claim.installer.name.replace(
                                  " (Demo Listing)",
                                  ""
                                )}
                              </Link>
                            ) : (
                              <span className="font-mono text-[#474B54]">
                                {claim.installerSlug}
                              </span>
                            )}
                            <p className="font-mono text-[11px] text-[#5F636E]">
                              {claim.referenceId}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-[#1D1F27]">
                              {claim.claimantName} ({claim.roleInCompany})
                            </p>
                            <p className="text-[11px] text-[#5F636E]">
                              {claim.businessEmail}
                            </p>
                          </td>
                          <td className="max-w-xs px-4 py-3 text-[#474B54]">
                            {claim.verificationNote}
                          </td>
                          <td className="px-4 py-3">
                            <StatusTag status={claim.status} />
                          </td>
                          <td className="px-4 py-3 text-right">
                            {claim.status === "pending" ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  disabled={busyId === claim.id}
                                  onClick={() =>
                                    void reviewClaim(claim.id, "approved")
                                  }
                                  className="rounded border border-[#D94500] bg-[#F54E00] px-2.5 py-1 text-xs font-semibold text-white shadow-[0_2px_0_0_#B83800] active:translate-y-[1px] active:shadow-none cursor-pointer disabled:opacity-50"
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  disabled={busyId === claim.id}
                                  onClick={() =>
                                    void reviewClaim(claim.id, "rejected")
                                  }
                                  className="rounded border border-[#D0D1C9] bg-white px-2.5 py-1 text-xs font-semibold text-[#991B1B] shadow-[0_2px_0_0_#D0D1C9] active:translate-y-[1px] active:shadow-none cursor-pointer disabled:opacity-50"
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span className="text-[11px] text-[#868A94]">
                                Reviewed
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {/* SECTION: FEATURE-FLAG STYLE VERIFICATION MATRIX */}
          {data && section === "verification" ? (
            <div className="mt-5 overflow-hidden rounded-md border border-[#E5E7E0] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#E5E7E0] bg-[#FAFBF8] text-[11px] font-medium text-[#5F636E]">
                    <tr>
                      <th className="px-4 py-2.5">Installer</th>
                      <th className="px-3 py-2.5">City</th>
                      <th className="px-3 py-2.5 text-center">Claimed</th>
                      <th className="px-3 py-2.5 text-center">Reg. checked</th>
                      <th className="px-3 py-2.5 text-center">
                        Scheme verified
                      </th>
                      <th className="px-3 py-2.5 text-center">Contact</th>
                      <th className="px-3 py-2.5 text-center">Sponsored</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7E0]">
                    {filteredInstallers.map((installer) => {
                      const cleanName = installer.name.replace(
                        " (Demo Listing)",
                        ""
                      );
                      return (
                        <tr
                          key={installer.id}
                          className="hover:bg-[#FAFBF8] transition-colors"
                        >
                          <td className="px-4 py-2.5">
                            <div className="flex items-center gap-2">
                              <Link
                                href={`/installers/${installer.slug}`}
                                className="font-semibold text-[#1D1F27] hover:text-[#F54E00]"
                              >
                                {cleanName}
                              </Link>
                              {installer.isDemoRecord ? (
                                <span className="rounded border border-[#E5E7E0] bg-[#F3F4EF] px-1.5 py-0.5 text-[10px] text-[#5F636E]">
                                  Demo
                                </span>
                              ) : (
                                <span className="rounded border border-[#BBF7D0] bg-[#DCFCE7] px-1.5 py-0.5 text-[10px] font-medium text-[#166534]">
                                  Live
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#868A94] tabular-nums">
                              {installer._count.quoteMatches} matched quotes ·
                              Updated {installer.lastUpdatedAt}
                            </p>
                          </td>
                          <td className="px-3 py-2.5 text-[#474B54]">
                            {installer.cityName}
                          </td>
                          {(
                            [
                              {
                                key: "companyClaimed",
                                label: `Claimed for ${cleanName}`,
                                accent: "orange" as const,
                              },
                              {
                                key: "companyRegistrationChecked",
                                label: `Registration checked for ${cleanName}`,
                                accent: "orange" as const,
                              },
                              {
                                key: "certificationIndependentlyVerified",
                                label: `Scheme verified for ${cleanName}`,
                                accent: "orange" as const,
                              },
                              {
                                key: "contactDetailsConfirmed",
                                label: `Contact confirmed for ${cleanName}`,
                                accent: "orange" as const,
                              },
                              {
                                key: "isSponsored",
                                label: `Sponsored for ${cleanName}`,
                                accent: "ink" as const,
                              },
                            ] as const
                          ).map((col) => (
                            <td
                              key={col.key}
                              className="px-3 py-2.5 text-center"
                            >
                              <div className="flex justify-center">
                                <TactileSwitch
                                  checked={installer[col.key]}
                                  disabled={
                                    busyId === `${installer.id}:${col.key}`
                                  }
                                  label={col.label}
                                  accent={col.accent}
                                  onToggle={() =>
                                    void toggleVerification(installer, col.key)
                                  }
                                />
                              </div>
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
