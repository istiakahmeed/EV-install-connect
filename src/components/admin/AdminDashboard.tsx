"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Database,
  Download,
  FileCheck2,
  Inbox,
  KeyRound,
  LayoutGrid,
  LogOut,
  Mail,
  Menu,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  InstallerEditorModal,
  type EditableInstallerData,
} from "@/components/admin/InstallerEditorModal";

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
  reviewNotes: string | null;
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
  reviewNotes: string | null;
  createdAt: string;
  installer: {
    id: string;
    slug: string;
    name: string;
    cityName: string;
    companyClaimed: boolean;
  } | null;
}

interface AdminContactMessage {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: string;
  createdAt: string;
}

interface AdminInstaller {
  id: string;
  slug: string;
  name: string;
  citySlug: string;
  cityName: string;
  region: string;
  shortDescription: string;
  description: string;
  postcodeAreasJson: string;
  serviceAreasJson: string;
  segmentsJson: string;
  servicesJson: string;
  chargerBrandsJson: string;
  websiteUrl: string | null;
  phoneDisplay: string | null;
  emailDisplay: string | null;
  openingHoursSummary: string | null;
  registrationNote: string;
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
  databaseMode:
    | "local-sqlite"
    | "cloudflare-d1-http"
    | "cloudflare-d1-binding";
  counts: {
    installers: number;
    liveInstallers: number;
    demoInstallers: number;
    verifiedInstallers: number;
    cities: number;
    quotes: number;
    pendingRegistrations: number;
    pendingClaims: number;
    newContactMessages: number;
  };
  cities: Array<{ slug: string; name: string; region: string }>;
  quotes: AdminQuote[];
  registrations: AdminRegistration[];
  claims: AdminClaim[];
  contactMessages: AdminContactMessage[];
  installers: AdminInstaller[];
}

type AdminSection =
  | "overview"
  | "quotes"
  | "registrations"
  | "claims"
  | "contacts"
  | "verification";

function safeParseArray(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

const SECTION_META: Record<
  AdminSection,
  { label: string; subtitle: string }
> = {
  overview: {
    label: "Operations overview",
    subtitle:
      "Live directory audit health, postcode-matched quote enquiries, and contractor review queues.",
  },
  quotes: {
    label: "Quote enquiries",
    subtitle:
      "Inspect postcode-matched homeowner & workplace enquiries (capped at max 3 local pros).",
  },
  registrations: {
    label: "Contractor registrations",
    subtitle:
      "Review UK electrical business applications and publish verified listings to the live directory.",
  },
  claims: {
    label: "Profile ownership claims",
    subtitle:
      "Verify domain email and company records before granting contractor listing ownership.",
  },
  contacts: {
    label: "Contact enquiries",
    subtitle:
      "Review general directory messages, editorial updates, and UK GDPR data requests.",
  },
  verification: {
    label: "Directory & verification matrix",
    subtitle:
      "Create or edit UK installers and manage independent 4-part audit checks separately from sponsored placements.",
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

function countAuditScore(installer: AdminInstaller): number {
  return [
    installer.companyClaimed,
    installer.companyRegistrationChecked,
    installer.certificationIndependentlyVerified,
    installer.contactDetailsConfirmed,
  ].filter(Boolean).length;
}

function StatusTag({ status }: { status: string }) {
  const styles: Record<string, string> = {
    approved: "bg-mint text-obsidian",
    matched: "bg-mint/75 text-obsidian",
    contacted: "bg-tint text-brand ring-1 ring-teal/30",
    pending: "bg-blush text-obsidian",
    new: "bg-canvas text-obsidian ring-1 ring-border",
    rejected: "bg-red-100 text-red-800",
    closed: "bg-canvas text-muted ring-1 ring-border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize",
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
  accent = "teal",
  onToggle,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  accent?: "teal" | "obsidian";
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
          ? accent === "obsidian"
            ? "border-obsidian bg-obsidian"
            : "border-teal bg-teal"
          : "border-border-strong bg-canvas"
      )}
    >
      <span
        className={cn(
          "inline-block h-3.5 w-3.5 transform rounded-full shadow-xs transition-transform",
          checked
            ? accent === "obsidian"
              ? "translate-x-[18px] bg-aqua"
              : "translate-x-[18px] bg-obsidian"
            : "translate-x-[2px] bg-muted/60"
        )}
      />
    </button>
  );
}

export function AdminDashboard({
  keyRequired,
  notConfigured = false,
}: {
  keyRequired: boolean;
  notConfigured?: boolean;
}) {
  const [keyInput, setKeyInput] = React.useState<string>("");
  const [needsAuth, setNeedsAuth] = React.useState<boolean>(keyRequired);
  const [serverNotConfigured, setServerNotConfigured] =
    React.useState<boolean>(notConfigured);
  const [data, setData] = React.useState<OverviewPayload | null>(null);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [error, setError] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);
  const [section, setSection] = React.useState<AdminSection>("overview");
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [cityFilter, setCityFilter] = React.useState<string>("all");
  const [auditFilter, setAuditFilter] = React.useState<
    "all" | "needs_review" | "sponsored"
  >("all");
  const [expandedQuoteId, setExpandedQuoteId] = React.useState<string | null>(
    null
  );
  const [reviewNotesMap, setReviewNotesMap] = React.useState<
    Record<string, string>
  >({});
  const [editorOpen, setEditorOpen] = React.useState<boolean>(false);
  const [editingInstaller, setEditingInstaller] =
    React.useState<EditableInstallerData | null>(null);
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = React.useState<boolean>(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const jsonHeaders: HeadersInit = { "Content-Type": "application/json" };

  const loadOverview = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/overview", {
        credentials: "same-origin",
        cache: "no-store",
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (res.status === 503 && json.notConfigured) {
        setServerNotConfigured(true);
        setNeedsAuth(true);
        setData(null);
        return;
      }
      if (res.status === 401 && json.requiresKey) {
        setNeedsAuth(true);
        setData(null);
        return;
      }
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Unable to load admin records.");
      }
      setServerNotConfigured(false);
      setNeedsAuth(false);
      setData(json as OverviewPayload);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to reach admin API."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (!notConfigured) {
      void loadOverview();
    } else {
      setLoading(false);
    }
  }, [loadOverview, notConfigured]);

  // Cmd/Ctrl+K quick search focus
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
    setError(null);
    setBusyId("login");
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        credentials: "same-origin",
        headers: jsonHeaders,
        body: JSON.stringify({ key: keyInput.trim() }),
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (res.status === 503 && json.notConfigured) {
        setServerNotConfigured(true);
        return;
      }
      if (!res.ok || !json.ok) {
        setError(json.error || "Invalid admin access key.");
        return;
      }
      setKeyInput("");
      setNeedsAuth(false);
      await loadOverview();
    } catch {
      setError("Network error while verifying admin access key.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/session", {
      method: "DELETE",
      credentials: "same-origin",
    });
    setData(null);
    setNeedsAuth(true);
    setToast(null);
  }

  async function updateQuoteStatus(id: string, status: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/quotes/${id}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: jsonHeaders,
        body: JSON.stringify({ status }),
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(`Quote status saved as ${status}.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Quote update failed.");
    } finally {
      setBusyId(null);
    }
  }

  async function updateContactStatus(id: string, status: string) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/contacts/${id}`, {
        method: "PATCH",
        credentials: "same-origin",
        headers: jsonHeaders,
        body: JSON.stringify({ status }),
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(`Contact enquiry marked ${status.replace("_", " ")}.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Contact update failed.");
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
        credentials: "same-origin",
        headers: jsonHeaders,
        body: JSON.stringify({
          status,
          reviewNotes: reviewNotesMap[id]?.trim() || undefined,
        }),
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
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
        credentials: "same-origin",
        headers: jsonHeaders,
        body: JSON.stringify({
          status,
          reviewNotes: reviewNotesMap[id]?.trim() || undefined,
        }),
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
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
          credentials: "same-origin",
          headers: jsonHeaders,
          body: JSON.stringify({ [field]: !installer[field] }),
        }
      );
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(
        `Saved audit update for ${installer.name.replace(" (Demo Listing)", "")}.`
      );
      await loadOverview();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification update failed."
      );
    } finally {
      setBusyId(null);
    }
  }

  async function verifyAllFourChecks(installer: AdminInstaller) {
    setBusyId(`${installer.id}:all`);
    try {
      const res = await fetch(
        `/api/admin/installers/${installer.id}/verification`,
        {
          method: "PATCH",
          credentials: "same-origin",
          headers: jsonHeaders,
          body: JSON.stringify({
            companyClaimed: true,
            companyRegistrationChecked: true,
            certificationIndependentlyVerified: true,
            contactDetailsConfirmed: true,
          }),
        }
      );
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Update failed.");
      setToast(
        `All 4 audit checks verified for ${installer.name.replace(" (Demo Listing)", "")}.`
      );
      await loadOverview();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification update failed."
      );
    } finally {
      setBusyId(null);
    }
  }

  async function deleteInstaller(installer: AdminInstaller) {
    const cleanName = installer.name.replace(" (Demo Listing)", "");
    if (!window.confirm(`Permanently delete "${cleanName}" from the directory?`)) {
      return;
    }
    setBusyId(`${installer.id}:delete`);
    try {
      const res = await fetch(`/api/admin/installers/${installer.id}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Delete failed.");
      setToast(`Removed ${cleanName} from the directory.`);
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete installer.");
    } finally {
      setBusyId(null);
    }
  }

  async function purgeDemoListings() {
    if (
      !window.confirm(
        `Delete all ${data?.counts.demoInstallers ?? 0} demonstration installer profiles? Live listings and city hubs will not be affected.`
      )
    ) {
      return;
    }
    setBusyId("purge-demo");
    try {
      const res = await fetch("/api/admin/demo", {
        method: "DELETE",
        credentials: "same-origin",
      });
      const json = (await res.json()) as Partial<OverviewPayload> & {
        ok?: boolean;
        error?: string;
        notConfigured?: boolean;
        requiresKey?: boolean;
        approvedInstallerSlug?: string | null;
        deletedCount?: number;
      };
      if (!res.ok || !json.ok) throw new Error(json.error || "Purge failed.");
      setToast(`Purged ${json.deletedCount} demonstration installer profiles.`);
      await loadOverview();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to purge demo records."
      );
    } finally {
      setBusyId(null);
    }
  }

  function openEditModal(installer: AdminInstaller) {
    setEditingInstaller({
      id: installer.id,
      name: installer.name,
      slug: installer.slug,
      citySlug: installer.citySlug,
      shortDescription: installer.shortDescription,
      description: installer.description,
      postcodeAreas: safeParseArray(installer.postcodeAreasJson),
      serviceAreas: safeParseArray(installer.serviceAreasJson),
      segments: safeParseArray(installer.segmentsJson).filter(
        (s): s is "residential" | "commercial" =>
          s === "residential" || s === "commercial"
      ),
      services: safeParseArray(installer.servicesJson),
      chargerBrands: safeParseArray(installer.chargerBrandsJson),
      websiteUrl: installer.websiteUrl,
      phoneDisplay: installer.phoneDisplay,
      emailDisplay: installer.emailDisplay,
      openingHoursSummary: installer.openingHoursSummary,
      registrationNote: installer.registrationNote,
      isDemoRecord: installer.isDemoRecord,
      isSponsored: installer.isSponsored,
      companyClaimed: installer.companyClaimed,
      companyRegistrationChecked: installer.companyRegistrationChecked,
      certificationIndependentlyVerified:
        installer.certificationIndependentlyVerified,
      contactDetailsConfirmed: installer.contactDetailsConfirmed,
    });
    setEditorOpen(true);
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

  const filteredContacts = React.useMemo(() => {
    if (!data) return [];
    if (!q) return data.contactMessages;
    return data.contactMessages.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q)
    );
  }, [data, q]);

  const uniqueCities = React.useMemo(() => {
    if (!data) return [];
    return Array.from(new Set(data.installers.map((i) => i.cityName))).sort();
  }, [data]);

  const filteredInstallers = React.useMemo(() => {
    if (!data) return [];
    return data.installers.filter((item) => {
      if (cityFilter !== "all" && item.cityName !== cityFilter) return false;
      if (auditFilter === "needs_review" && countAuditScore(item) === 4) {
        return false;
      }
      if (auditFilter === "sponsored" && !item.isSponsored) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.cityName.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [data, q, cityFilter, auditFilter]);

  const auditSummary = React.useMemo(() => {
    if (!data || data.installers.length === 0) return null;
    const total = data.installers.length;
    const claimed = data.installers.filter((i) => i.companyClaimed).length;
    const regChecked = data.installers.filter(
      (i) => i.companyRegistrationChecked
    ).length;
    const schemeVerified = data.installers.filter(
      (i) => i.certificationIndependentlyVerified
    ).length;
    const contactConfirmed = data.installers.filter(
      (i) => i.contactDetailsConfirmed
    ).length;
    const sponsored = data.installers.filter((i) => i.isSponsored).length;

    return {
      total,
      sponsored,
      tiers: [
        { num: "01", label: "Profile claimed", count: claimed },
        { num: "02", label: "UK company registration", count: regChecked },
        { num: "03", label: "Official scheme register", count: schemeVerified },
        { num: "04", label: "Direct contact & postcodes", count: contactConfirmed },
      ],
    };
  }, [data]);

  if (serverNotConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian px-4">
        <div className="w-full max-w-md rounded-[26px] border border-white/12 bg-white p-7 text-obsidian shadow-2xl">
          <div className="flex items-center gap-2.5 text-sm font-bold text-obsidian">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-red-700">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="leading-none">Admin Console Locked</p>
              <p className="mt-1 text-[11px] font-medium text-muted">
                Production fail-closed safeguard active
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Set the{" "}
            <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] font-semibold text-obsidian ring-1 ring-border">
              ADMIN_ACCESS_KEY
            </code>{" "}
            secret in your Cloudflare Worker or hosting environment to enable
            operations access.
          </p>
          <div className="mt-5">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full bg-obsidian px-5 text-xs font-bold text-white hover:bg-forest"
            >
              Return to directory
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian px-4">
        <div className="w-full max-w-sm rounded-[26px] border border-white/12 bg-white p-7 text-obsidian shadow-2xl">
          <div className="flex items-center gap-2.5 text-sm font-bold text-obsidian">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian text-aqua">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="leading-none">EVInstallConnect</p>
              <p className="mt-1 text-[11px] font-medium text-muted">
                Operations &amp; Audit Console
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Enter your configured{" "}
            <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-[11px] font-semibold text-obsidian ring-1 ring-border">
              ADMIN_ACCESS_KEY
            </code>{" "}
            to start an encrypted HttpOnly admin session.
          </p>
          <form onSubmit={handleUnlock} className="mt-5 space-y-3">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Enter access key"
              required
              className="h-11 w-full rounded-xl border border-border-strong bg-canvas px-3.5 text-xs font-medium text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
            />
            {error ? (
              <p className="text-xs font-semibold text-red-700">{error}</p>
            ) : null}
            <button
              type="submit"
              disabled={busyId === "login"}
              className="h-11 w-full rounded-full bg-obsidian px-4 text-xs font-bold text-white transition-colors hover:bg-forest cursor-pointer disabled:opacity-50"
            >
              {busyId === "login" ? "Verifying..." : "Sign in to console"}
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
      id: "contacts",
      label: "Contact inbox",
      icon: Mail,
      badge: data?.counts.newContactMessages,
    },
    {
      id: "verification",
      label: "Directory & audit",
      icon: ShieldCheck,
      badge: data?.counts.installers,
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-obsidian p-4 text-white">
      <div>
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 py-1.5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-aqua text-obsidian">
              <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
            </span>
            <div>
              <p className="leading-none">EVInstallConnect</p>
              <p className="mt-0.5 text-[10px] font-medium text-mint/70">
                Operations Console
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <p className="px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
            Workbenches
          </p>
          <nav className="mt-2 space-y-1" aria-label="Admin sections">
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
                    "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                    active
                      ? "bg-forest font-bold text-white ring-1 ring-aqua/30"
                      : "font-medium text-white/70 hover:bg-white/[0.06] hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={cn(
                        "h-4 w-4",
                        active ? "text-aqua" : "text-white/50"
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums",
                        active
                          ? "bg-aqua text-obsidian"
                          : "bg-white/10 text-white/75"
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

        {/* Datastore Telemetry */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white/45">
            Datastore
          </p>
          <div className="mt-2 rounded-2xl border border-white/10 bg-forest/55 p-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-aqua" />
              <span>
                {data?.databaseMode === "cloudflare-d1-binding"
                  ? "Cloudflare D1 (Binding)"
                  : data?.databaseMode === "cloudflare-d1-http"
                    ? "Cloudflare D1 HTTP"
                    : "Local SQLite"}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-white/60">
              Prisma 7 &middot; Dual SQLite / D1 ready
            </p>
          </div>
        </div>
      </div>

      {/* Storefront Quick Links */}
      <div className="space-y-1 border-t border-white/10 pt-3">
        <Link
          href="/"
          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span>View homepage</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-aqua" />
        </Link>
        <Link
          href="/installers"
          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span>Open directory</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
        </Link>
        <Link
          href="/request-a-quote"
          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <span>Test quote form</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
        </Link>
        {keyRequired ? (
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-white/[0.06] hover:text-red-200 cursor-pointer"
          >
            <span>Sign out</span>
            <LogOut className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-obsidian">
      {/* Desktop Obsidian Sidebar */}
      <aside className="hidden w-60 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Dismiss navigation overlay"
            className="flex-1 bg-obsidian/45 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      ) : null}

      {/* Main Operations Stage */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Utility Bar */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-white/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-border bg-canvas p-1.5 text-obsidian lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-medium text-muted">Admin</span>
            <span className="text-border-strong">/</span>
            <span className="font-bold text-obsidian">
              {SECTION_META[section].label}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden sm:block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-teal"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search records..."
                className="h-9 w-56 rounded-full border border-border-strong bg-canvas pl-8 pr-12 text-xs font-medium text-obsidian placeholder:font-normal placeholder:text-muted focus:border-obsidian focus:bg-white focus:outline-none"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-obsidian cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted">
                  ⌘K
                </kbd>
              )}
            </div>

            <button
              type="button"
              onClick={() => void loadOverview()}
              disabled={loading}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border-strong bg-white px-3.5 text-xs font-bold text-obsidian transition-colors hover:border-obsidian hover:bg-canvas cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5 text-teal", loading && "animate-spin")}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
          </div>
        </header>

        {/* Main Content Container */}
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-7">
          {/* Page Heading */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
                {SECTION_META[section].label}
              </h1>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                {SECTION_META[section].subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {section === "quotes" ||
              section === "registrations" ||
              section === "contacts" ||
              section === "verification" ? (
                <a
                  href={`/api/admin/export?type=${
                    section === "verification" ? "installers" : section
                  }`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-3.5 py-1.5 text-xs font-bold text-obsidian hover:border-obsidian"
                >
                  <Download className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                  <span>Export CSV</span>
                </a>
              ) : null}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-bold text-obsidian">
                <Database className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>
                  {data?.databaseMode === "cloudflare-d1-binding"
                    ? "Cloudflare D1 Binding"
                    : data?.databaseMode === "cloudflare-d1-http"
                      ? "Cloudflare D1 HTTP"
                      : "SQLite · prisma/dev.db"}
                </span>
              </div>
            </div>
          </div>

          {/* Toast & Error Alerts */}
          {toast ? (
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-mint px-4 py-2.5 text-xs font-bold text-obsidian">
              <span>{toast}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-obsidian/70 hover:text-obsidian cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : null}

          {error ? (
            <div className="mt-4 rounded-2xl bg-red-100 px-4 py-2.5 text-xs font-bold text-red-900">
              {error}
            </div>
          ) : null}

          {data && data.counts.demoInstallers > 0 ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-blush/65 px-4 py-3 text-xs text-obsidian">
              <div>
                <span className="font-bold">
                  {data.counts.demoInstallers} demonstration installer{" "}
                  {data.counts.demoInstallers === 1 ? "profile" : "profiles"} in database
                </span>
                <span className="ml-2 text-obsidian/75">
                  Purge sample listings before launching with live UK contractors.
                </span>
              </div>
              <button
                type="button"
                disabled={busyId === "purge-demo"}
                onClick={() => void purgeDemoListings()}
                className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-3.5 py-1.5 text-xs font-bold text-white hover:bg-forest cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                <span>
                  {busyId === "purge-demo"
                    ? "Purging..."
                    : "Purge demo listings"}
                </span>
              </button>
            </div>
          ) : null}

          {/* 5 Sculpted KPI Cards */}
          {data ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {[
                {
                  label: "Installers",
                  value: data.counts.installers,
                  note: `${data.counts.cities} UK hubs`,
                  target: "verification" as AdminSection,
                  tone: "white",
                },
                {
                  label: "Scheme verified",
                  value: data.counts.verifiedInstallers,
                  note: `${Math.round(
                    (data.counts.verifiedInstallers /
                      Math.max(1, data.counts.installers)) *
                      100
                  )}% audited`,
                  target: "verification" as AdminSection,
                  tone: "mint",
                },
                {
                  label: "Quote enquiries",
                  value: data.counts.quotes,
                  note: "Max 3 pros/lead",
                  target: "quotes" as AdminSection,
                  tone: "white",
                },
                {
                  label: "Registrations",
                  value: data.counts.pendingRegistrations,
                  note: "Pending review",
                  target: "registrations" as AdminSection,
                  tone: data.counts.pendingRegistrations > 0 ? "blush" : "white",
                },
                {
                  label: "Profile claims",
                  value: data.counts.pendingClaims,
                  note: "Ownership queue",
                  target: "claims" as AdminSection,
                  tone: data.counts.pendingClaims > 0 ? "blush" : "white",
                },
              ].map((metric) => {
                const isCurrentTab = section === metric.target;
                return (
                  <button
                    key={metric.label}
                    type="button"
                    onClick={() => setSection(metric.target)}
                    className={cn(
                      "rounded-[20px] p-4 text-left transition-all cursor-pointer",
                      metric.tone === "mint"
                        ? "bg-mint text-obsidian"
                        : metric.tone === "blush"
                          ? "bg-blush text-obsidian"
                          : "border border-border bg-white text-obsidian hover:border-obsidian/35",
                      isCurrentTab && "ring-2 ring-obsidian"
                    )}
                  >
                    <p className="text-[11px] font-bold opacity-70">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium opacity-65">
                      {metric.note}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* Mobile Search */}
          <div className="mt-4 sm:hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search records..."
              className="h-10 w-full rounded-full border border-border-strong bg-white px-4 text-xs font-medium text-obsidian focus:border-obsidian focus:outline-none"
            />
          </div>

          {loading && !data ? (
            <div className="mt-6 rounded-[24px] border border-border bg-white p-12 text-center text-xs font-semibold text-muted">
              Loading SQLite / D1 records...
            </div>
          ) : null}

          {/* SECTION 1: OVERVIEW */}
          {data && section === "overview" ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Left (7 cols): Recent Quote Enquiries + 4-Tier Audit Health */}
              <div className="space-y-6 lg:col-span-7">
                {auditSummary ? (
                  <div className="rounded-[24px] border border-border bg-white p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-bold text-obsidian">
                          Four-part directory audit coverage
                        </h2>
                        <p className="text-xs text-muted">
                          Independent trust checks across {auditSummary.total} UK
                          listings
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSection("verification")}
                        className="rounded-full bg-canvas px-3 py-1.5 text-xs font-bold text-obsidian ring-1 ring-border hover:border-obsidian cursor-pointer"
                      >
                        Open matrix
                      </button>
                    </div>

                    <div className="mt-5 space-y-3.5">
                      {auditSummary.tiers.map((tier) => {
                        const pct = Math.round(
                          (tier.count / Math.max(1, auditSummary.total)) * 100
                        );
                        return (
                          <div key={tier.num}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-obsidian">
                                <span className="mr-2 font-mono text-[11px] font-bold text-teal">
                                  {tier.num}
                                </span>
                                {tier.label}
                              </span>
                              <span className="font-bold text-obsidian tabular-nums">
                                {tier.count}/{auditSummary.total} ({pct}%)
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-canvas">
                              <div
                                className="h-full rounded-full bg-teal transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-xl bg-blush px-3.5 py-2.5 text-xs font-semibold text-obsidian">
                      <span>Active &ldquo;Sponsored&rdquo; placements</span>
                      <span className="font-bold tabular-nums">
                        {auditSummary.sponsored} (strictly separated from audit
                        badges)
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Recent Quote Enquiries */}
                <div className="overflow-hidden rounded-[24px] border border-border bg-white">
                  <div className="flex items-center justify-between border-b border-border px-6 py-4">
                    <h2 className="text-sm font-bold text-obsidian">
                      Recent postcode quote enquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSection("quotes")}
                      className="text-xs font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand cursor-pointer"
                    >
                      View all
                    </button>
                  </div>

                  {data.quotes.length === 0 ? (
                    <div className="p-8 text-center">
                      <p className="text-sm font-bold text-obsidian">
                        No quote enquiries submitted yet
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Test the postcode quote matcher to see persisted leads
                        and installer match scores here.
                      </p>
                      <Link
                        href="/request-a-quote"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua"
                      >
                        <span>Test quote form</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                          <tr>
                            <th className="px-5 py-2.5">Reference</th>
                            <th className="px-4 py-2.5">Customer</th>
                            <th className="px-4 py-2.5">Postcode</th>
                            <th className="px-4 py-2.5">Matched</th>
                            <th className="px-5 py-2.5">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {data.quotes.slice(0, 6).map((quote) => (
                            <tr
                              key={quote.id}
                              className="transition-colors hover:bg-canvas/70"
                            >
                              <td className="px-5 py-3 font-mono text-[11px] text-muted">
                                {quote.referenceId}
                              </td>
                              <td className="px-4 py-3 font-bold text-obsidian">
                                {quote.fullName}
                              </td>
                              <td className="px-4 py-3 font-bold text-obsidian tabular-nums">
                                {quote.postcode}
                              </td>
                              <td className="px-4 py-3 font-semibold text-muted tabular-nums">
                                {quote.matches.length} pros
                              </td>
                              <td className="px-5 py-3">
                                <StatusTag status={quote.status} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Right (5 cols): Action Queues + Quick Architecture Charter */}
              <div className="space-y-6 lg:col-span-5">
                <div className="overflow-hidden rounded-[24px] border border-border bg-white">
                  <div className="border-b border-border px-6 py-4">
                    <h2 className="text-sm font-bold text-obsidian">
                      Operator review queues
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {[
                      {
                        title: "Contractor registrations",
                        sub: `${data.counts.pendingRegistrations} pending approval`,
                        action: "Review",
                        target: "registrations" as AdminSection,
                      },
                      {
                        title: "Profile ownership claims",
                        sub: `${data.counts.pendingClaims} pending verification`,
                        action: "Review",
                        target: "claims" as AdminSection,
                      },
                      {
                        title: "Four-part verification matrix",
                        sub: `${data.counts.verifiedInstallers} of ${data.counts.installers} scheme-verified`,
                        action: "Audit",
                        target: "verification" as AdminSection,
                      },
                    ].map((qItem) => (
                      <div
                        key={qItem.title}
                        className="flex items-center justify-between px-6 py-4"
                      >
                        <div>
                          <p className="text-xs font-bold text-obsidian">
                            {qItem.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted">
                            {qItem.sub}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSection(qItem.target)}
                          className="rounded-full border border-border-strong bg-white px-3.5 py-1.5 text-xs font-bold text-obsidian transition-colors hover:border-obsidian hover:bg-canvas cursor-pointer"
                        >
                          {qItem.action}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[24px] bg-obsidian p-6 text-white">
                  <span className="rounded-full bg-aqua/15 px-2.5 py-1 text-[11px] font-bold text-aqua">
                    Platform integrity rule
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">
                    Strict ad &amp; verification separation
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Toggling &ldquo;Sponsored&rdquo; on any contractor never
                    grants a NICEIC, NAPIT, SELECT, or OZEV verification badge,
                    and quote enquiries remain strictly capped at 3 postcode
                    matches.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* SECTION 2: QUOTE ENQUIRIES */}
          {data && section === "quotes" ? (
            <div className="mt-6 overflow-hidden rounded-[24px] border border-border bg-white">
              {filteredQuotes.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-sm font-bold text-obsidian">
                    No matching quote enquiries
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Submit a test quote enquiry or clear your search filter.
                  </p>
                  <Link
                    href="/request-a-quote"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua"
                  >
                    <span>Open quote form</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                      <tr>
                        <th className="w-8 px-4 py-3" />
                        <th className="px-3 py-3">Reference</th>
                        <th className="px-3 py-3">Customer</th>
                        <th className="px-3 py-3">Postcode</th>
                        <th className="px-3 py-3">Installation</th>
                        <th className="px-3 py-3">Matched</th>
                        <th className="px-3 py-3">Submitted</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredQuotes.map((quote) => {
                        const expanded = expandedQuoteId === quote.id;
                        return (
                          <React.Fragment key={quote.id}>
                            <tr className="transition-colors hover:bg-canvas/70">
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedQuoteId(
                                      expanded ? null : quote.id
                                    )
                                  }
                                  className="rounded-full p-1 text-muted hover:bg-mint/50 hover:text-obsidian cursor-pointer"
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
                              <td className="px-3 py-3 font-mono text-[11px] text-muted">
                                {quote.referenceId}
                              </td>
                              <td className="px-3 py-3">
                                <p className="font-bold text-obsidian">
                                  {quote.fullName}
                                </p>
                                <p className="text-[11px] text-muted">
                                  {quote.email}
                                </p>
                              </td>
                              <td className="px-3 py-3 font-bold text-obsidian tabular-nums">
                                {quote.postcode}
                              </td>
                              <td className="px-3 py-3 font-medium text-ink">
                                {quote.installationType}
                              </td>
                              <td className="px-3 py-3 font-bold text-obsidian tabular-nums">
                                {quote.matches.length}
                              </td>
                              <td className="px-3 py-3 text-muted tabular-nums">
                                {formatShortDate(quote.createdAt)}
                              </td>
                              <td className="px-4 py-3">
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
                                  className="rounded-full border border-border-strong bg-white px-3 py-1 text-xs font-bold text-obsidian focus:border-obsidian focus:outline-none cursor-pointer"
                                >
                                  <option value="new">New</option>
                                  <option value="matched">Matched</option>
                                  <option value="contacted">Contacted</option>
                                  <option value="closed">Closed</option>
                                </select>
                              </td>
                            </tr>
                            {expanded ? (
                              <tr className="bg-canvas/75">
                                <td colSpan={8} className="px-6 py-4">
                                  <div className="grid gap-4 text-xs sm:grid-cols-4">
                                    <div>
                                      <p className="text-[11px] font-semibold text-muted">
                                        Phone
                                      </p>
                                      <p className="mt-0.5 font-bold text-obsidian">
                                        {quote.phone}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] font-semibold text-muted">
                                        Property &amp; parking
                                      </p>
                                      <p className="mt-0.5 font-bold text-obsidian">
                                        {quote.propertyType} &middot;{" "}
                                        {quote.parkingSituation}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] font-semibold text-muted">
                                        Preferred charger
                                      </p>
                                      <p className="mt-0.5 font-bold text-obsidian">
                                        {quote.preferredBrand}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-[11px] font-semibold text-muted">
                                        Timeframe
                                      </p>
                                      <p className="mt-0.5 font-bold text-obsidian">
                                        {quote.timeframe}
                                      </p>
                                    </div>
                                  </div>
                                  {quote.projectNotes ? (
                                    <p className="mt-3 border-t border-border pt-3 text-xs text-ink">
                                      <span className="font-bold text-obsidian">
                                        Notes:{" "}
                                      </span>
                                      {quote.projectNotes}
                                    </p>
                                  ) : null}
                                  {quote.matches.length > 0 ? (
                                    <div className="mt-3 border-t border-border pt-3">
                                      <p className="text-[11px] font-bold text-muted">
                                        Matched local contractors (max 3)
                                      </p>
                                      <div className="mt-2 flex flex-wrap gap-2">
                                        {quote.matches.map((m) => (
                                          <Link
                                            key={m.id}
                                            href={`/installers/${m.installer.slug}`}
                                            className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-white px-3 py-1 text-xs font-bold text-obsidian hover:border-obsidian"
                                          >
                                            <span>
                                              {m.installer.name.replace(
                                                " (Demo Listing)",
                                                ""
                                              )}
                                            </span>
                                            <span className="rounded-full bg-mint px-2 py-0.5 font-mono text-[10px] font-bold text-obsidian">
                                              score {m.matchScore}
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

          {/* SECTION 3: REGISTRATIONS */}
          {data && section === "registrations" ? (
            <div className="mt-6 overflow-hidden rounded-[24px] border border-border bg-white">
              {filteredRegistrations.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-sm font-bold text-obsidian">
                    No contractor applications yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Submitted applications can be approved here to publish live
                    listings into the UK directory.
                  </p>
                  <Link
                    href="/for-installers#register"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua"
                  >
                    <span>Open registration form</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                      <tr>
                        <th className="px-5 py-3">Company</th>
                        <th className="px-4 py-3">Location</th>
                        <th className="px-4 py-3">Electrical scheme</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredRegistrations.map((reg) => (
                        <tr
                          key={reg.id}
                          className="transition-colors hover:bg-canvas/70"
                        >
                          <td className="px-5 py-3.5">
                            <p className="font-bold text-obsidian">
                              {reg.companyName}
                            </p>
                            <p className="text-[11px] text-muted">
                              {reg.contactName} &middot; {reg.email}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-obsidian">
                              {reg.city}
                            </p>
                            <p className="text-[11px] text-muted tabular-nums">
                              {reg.postcodeAreas}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-obsidian">
                              {reg.schemeMembership}
                              {reg.schemeRegistrationNumber
                                ? ` #${reg.schemeRegistrationNumber}`
                                : ""}
                            </p>
                            <p className="text-[11px] text-muted">
                              OZEV: {reg.ozevAuthorised} &middot; {reg.segments}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusTag status={reg.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <div className="inline-flex flex-wrap items-center justify-end gap-2">
                              {reg.approvedInstallerSlug ? (
                                <Link
                                  href={`/installers/${reg.approvedInstallerSlug}`}
                                  className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-bold text-obsidian hover:border-obsidian"
                                >
                                  <span>Open listing</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </Link>
                              ) : null}
                              {reg.status === "pending" ? (
                                <>
                                  <input
                                    type="text"
                                    value={reviewNotesMap[reg.id] ?? ""}
                                    onChange={(e) =>
                                      setReviewNotesMap((prev) => ({
                                        ...prev,
                                        [reg.id]: e.target.value,
                                      }))
                                    }
                                    placeholder="Optional review note..."
                                    aria-label={`Review note for ${reg.companyName}`}
                                    className="h-8 w-40 rounded-full border border-border-strong bg-canvas px-3 text-[11px] text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    disabled={busyId === reg.id}
                                    onClick={() =>
                                      void reviewRegistration(
                                        reg.id,
                                        "approved"
                                      )
                                    }
                                    className="rounded-full bg-teal px-3.5 py-1.5 text-xs font-bold text-obsidian hover:bg-aqua cursor-pointer disabled:opacity-50"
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
                                    className="rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:border-red-300 cursor-pointer disabled:opacity-50"
                                  >
                                    Reject
                                  </button>
                                </>
                              ) : reg.reviewNotes ? (
                                <span className="max-w-[180px] truncate text-[11px] text-muted" title={reg.reviewNotes}>
                                  {reg.reviewNotes}
                                </span>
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

          {/* SECTION 4: PROFILE CLAIMS */}
          {data && section === "claims" ? (
            <div className="mt-6 overflow-hidden rounded-[24px] border border-border bg-white">
              {filteredClaims.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-sm font-bold text-obsidian">
                    No ownership claims submitted yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Ownership verification requests from UK contractors appear
                    here for review.
                  </p>
                  <Link
                    href="/for-installers#claim"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua"
                  >
                    <span>Open claim form</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                      <tr>
                        <th className="px-5 py-3">Target listing</th>
                        <th className="px-4 py-3">Claimant</th>
                        <th className="px-4 py-3">Verification note</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-5 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredClaims.map((claim) => (
                        <tr
                          key={claim.id}
                          className="transition-colors hover:bg-canvas/70"
                        >
                          <td className="px-5 py-3.5">
                            {claim.installer ? (
                              <Link
                                href={`/installers/${claim.installer.slug}`}
                                className="font-bold text-obsidian hover:text-brand"
                              >
                                {claim.installer.name.replace(
                                  " (Demo Listing)",
                                  ""
                                )}
                              </Link>
                            ) : (
                              <span className="font-mono text-obsidian">
                                {claim.installerSlug}
                              </span>
                            )}
                            <p className="font-mono text-[11px] text-muted">
                              {claim.referenceId}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-obsidian">
                              {claim.claimantName} ({claim.roleInCompany})
                            </p>
                            <p className="text-[11px] text-muted">
                              {claim.businessEmail}
                            </p>
                          </td>
                          <td className="max-w-xs px-4 py-3.5 text-ink/85">
                            {claim.verificationNote}
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusTag status={claim.status} />
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {claim.status === "pending" ? (
                              <div className="inline-flex flex-wrap items-center justify-end gap-2">
                                <input
                                  type="text"
                                  value={reviewNotesMap[claim.id] ?? ""}
                                  onChange={(e) =>
                                    setReviewNotesMap((prev) => ({
                                      ...prev,
                                      [claim.id]: e.target.value,
                                    }))
                                  }
                                  placeholder="Optional review note..."
                                  aria-label={`Review note for ${claim.referenceId}`}
                                  className="h-8 w-40 rounded-full border border-border-strong bg-canvas px-3 text-[11px] text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
                                />
                                <button
                                  type="button"
                                  disabled={busyId === claim.id}
                                  onClick={() =>
                                    void reviewClaim(claim.id, "approved")
                                  }
                                  className="rounded-full bg-teal px-3.5 py-1.5 text-xs font-bold text-obsidian hover:bg-aqua cursor-pointer disabled:opacity-50"
                                >
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  disabled={busyId === claim.id}
                                  onClick={() =>
                                    void reviewClaim(claim.id, "rejected")
                                  }
                                  className="rounded-full border border-border-strong bg-white px-3 py-1.5 text-xs font-bold text-red-700 hover:border-red-300 cursor-pointer disabled:opacity-50"
                                >
                                  Reject
                                </button>
                              </div>
                            ) : (
                              <span
                                className="text-[11px] font-medium text-muted"
                                title={claim.reviewNotes ?? undefined}
                              >
                                {claim.reviewNotes ? claim.reviewNotes : "Reviewed"}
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

          {/* SECTION 4B: CONTACT INBOX */}
          {data && section === "contacts" ? (
            <div className="mt-6 overflow-hidden rounded-[24px] border border-border bg-white">
              {filteredContacts.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-sm font-bold text-obsidian">
                    No contact enquiries yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Messages submitted on /contact appear here with topic tags
                    and status controls.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua"
                  >
                    <span>Open contact page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                      <tr>
                        <th className="px-5 py-3">Reference &amp; Sender</th>
                        <th className="px-4 py-3">Topic</th>
                        <th className="px-4 py-3">Message</th>
                        <th className="px-4 py-3">Received</th>
                        <th className="px-5 py-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredContacts.map((msg) => (
                        <tr
                          key={msg.id}
                          className="transition-colors hover:bg-canvas/70"
                        >
                          <td className="px-5 py-3.5">
                            <p className="font-bold text-obsidian">{msg.name}</p>
                            <p className="text-[11px] text-muted">{msg.email}</p>
                            <p className="font-mono text-[10px] text-muted">
                              {msg.referenceId}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-bold text-obsidian ring-1 ring-border">
                              {msg.topic}
                            </span>
                          </td>
                          <td className="max-w-md px-4 py-3.5 text-ink/85">
                            {msg.message}
                          </td>
                          <td className="px-4 py-3.5 text-muted tabular-nums">
                            {formatShortDate(msg.createdAt)}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <select
                              aria-label={`Status for ${msg.referenceId}`}
                              value={msg.status}
                              disabled={busyId === msg.id}
                              onChange={(e) =>
                                void updateContactStatus(msg.id, e.target.value)
                              }
                              className="rounded-full border border-border-strong bg-white px-3 py-1 text-xs font-bold text-obsidian focus:border-obsidian focus:outline-none cursor-pointer"
                            >
                              <option value="new">New</option>
                              <option value="in_progress">In progress</option>
                              <option value="resolved">Resolved</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {/* SECTION 5: FOUR-PART VERIFICATION MATRIX */}
          {data && section === "verification" ? (
            <div className="mt-6 space-y-4">
              {/* Quick City, Audit Filters & Add Installer */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {["all", ...uniqueCities].map((city) => {
                    const active = cityFilter === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setCityFilter(city)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer",
                          active
                            ? "bg-obsidian text-aqua"
                            : "bg-white text-obsidian ring-1 ring-border hover:bg-mint/45"
                        )}
                      >
                        {city === "all" ? "All cities" : city}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-full border border-border bg-white p-1 text-xs">
                    {(
                      [
                        { id: "all", label: "All" },
                        { id: "needs_review", label: "Needs checks (<4/4)" },
                        { id: "sponsored", label: "Sponsored" },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAuditFilter(f.id)}
                        className={cn(
                          "rounded-full px-3 py-1 font-bold transition-colors cursor-pointer",
                          auditFilter === f.id
                            ? "bg-obsidian text-aqua"
                            : "text-muted hover:text-obsidian"
                        )}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingInstaller(null);
                      setEditorOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-4 py-2 text-xs font-bold text-white hover:bg-forest cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                    <span>Add live installer</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-[24px] border border-border bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-canvas text-[11px] font-bold text-muted">
                      <tr>
                        <th className="px-5 py-3">Contractor</th>
                        <th className="px-3 py-3">Audit</th>
                        <th className="px-3 py-3 text-center">01 Claimed</th>
                        <th className="px-3 py-3 text-center">02 UK Reg.</th>
                        <th className="px-3 py-3 text-center">03 Scheme</th>
                        <th className="px-3 py-3 text-center">04 Contact</th>
                        <th className="border-l border-border px-4 py-3 text-center">
                          Sponsored Ad
                        </th>
                        <th className="px-4 py-3 text-right">Manage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredInstallers.map((installer) => {
                        const cleanName = installer.name.replace(
                          " (Demo Listing)",
                          ""
                        );
                        const score = countAuditScore(installer);

                        return (
                          <tr
                            key={installer.id}
                            className="transition-colors hover:bg-canvas/65"
                          >
                            <td className="px-5 py-3.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <Link
                                  href={`/installers/${installer.slug}`}
                                  className="font-bold text-obsidian hover:text-brand"
                                >
                                  {cleanName}
                                </Link>
                                <span className="text-[11px] text-muted">
                                  &middot; {installer.cityName}
                                </span>
                                {installer.isDemoRecord ? (
                                  <span className="rounded-full bg-canvas px-2 py-0.5 text-[10px] font-semibold text-muted ring-1 ring-border">
                                    Demo
                                  </span>
                                ) : (
                                  <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-obsidian">
                                    Live
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-[11px] text-muted tabular-nums">
                                {installer._count.quoteMatches} matched quotes
                                &middot; Updated {installer.lastUpdatedAt}
                              </p>
                            </td>

                            <td className="px-3 py-3.5">
                              <div className="flex items-center gap-2">
                                <span
                                  className={cn(
                                    "rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums",
                                    score === 4
                                      ? "bg-mint text-obsidian"
                                      : "bg-blush text-obsidian"
                                  )}
                                >
                                  {score}/4
                                </span>
                                {score < 4 ? (
                                  <button
                                    type="button"
                                    disabled={
                                      busyId === `${installer.id}:all`
                                    }
                                    onClick={() =>
                                      void verifyAllFourChecks(installer)
                                    }
                                    className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-white px-2.5 py-0.5 text-[10px] font-bold text-obsidian hover:border-obsidian cursor-pointer disabled:opacity-45"
                                  >
                                    <Check className="h-2.5 w-2.5 text-teal" />
                                    <span>Verify 4/4</span>
                                  </button>
                                ) : null}
                              </div>
                            </td>

                            {(
                              [
                                {
                                  key: "companyClaimed",
                                  label: `Claimed for ${cleanName}`,
                                  accent: "teal" as const,
                                },
                                {
                                  key: "companyRegistrationChecked",
                                  label: `Registration checked for ${cleanName}`,
                                  accent: "teal" as const,
                                },
                                {
                                  key: "certificationIndependentlyVerified",
                                  label: `Scheme verified for ${cleanName}`,
                                  accent: "teal" as const,
                                },
                                {
                                  key: "contactDetailsConfirmed",
                                  label: `Contact confirmed for ${cleanName}`,
                                  accent: "teal" as const,
                                },
                              ] as const
                            ).map((col) => (
                              <td
                                key={col.key}
                                className="px-3 py-3.5 text-center"
                              >
                                <div className="flex justify-center">
                                  <TactileSwitch
                                    checked={installer[col.key]}
                                    disabled={
                                      busyId === `${installer.id}:${col.key}` ||
                                      busyId === `${installer.id}:all`
                                    }
                                    label={col.label}
                                    accent={col.accent}
                                    onToggle={() =>
                                      void toggleVerification(
                                        installer,
                                        col.key
                                      )
                                    }
                                  />
                                </div>
                              </td>
                            ))}

                            <td className="border-l border-border bg-canvas/35 px-4 py-3.5 text-center">
                              <div className="flex justify-center">
                                <TactileSwitch
                                  checked={installer.isSponsored}
                                  disabled={
                                    busyId === `${installer.id}:isSponsored`
                                  }
                                  label={`Sponsored ad flag for ${cleanName}`}
                                  accent="obsidian"
                                  onToggle={() =>
                                    void toggleVerification(
                                      installer,
                                      "isSponsored"
                                    )
                                  }
                                />
                              </div>
                            </td>

                            <td className="px-4 py-3.5 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openEditModal(installer)}
                                  className="rounded-full border border-border-strong bg-white p-1.5 text-obsidian hover:border-obsidian cursor-pointer"
                                  aria-label={`Edit ${cleanName}`}
                                  title="Edit installer"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={
                                    busyId === `${installer.id}:delete`
                                  }
                                  onClick={() => void deleteInstaller(installer)}
                                  className="rounded-full border border-border-strong bg-white p-1.5 text-red-700 hover:border-red-300 cursor-pointer disabled:opacity-45"
                                  aria-label={`Delete ${cleanName}`}
                                  title="Delete installer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <InstallerEditorModal
        open={editorOpen}
        initial={editingInstaller}
        cities={data?.cities ?? []}
        onClose={() => setEditorOpen(false)}
        onSaved={(message) => {
          setToast(message);
          void loadOverview();
        }}
      />
    </div>
  );
}
