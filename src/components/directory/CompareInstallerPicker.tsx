"use client";

import * as React from "react";
import { Check, Loader2, MapPin, Plus, Search, ShieldCheck, X } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { cn } from "@/lib/utils/cn";

const QUICK_CITIES = [
  { slug: "", label: "All UK" },
  { slug: "london", label: "London" },
  { slug: "manchester", label: "Manchester" },
  { slug: "birmingham", label: "Birmingham" },
  { slug: "bristol", label: "Bristol" },
  { slug: "leeds", label: "Leeds" },
  { slug: "glasgow", label: "Glasgow" },
  { slug: "edinburgh", label: "Edinburgh" },
  { slug: "sheffield", label: "Sheffield" },
] as const;

interface CompareInstallerPickerProps {
  open: boolean;
  mode: "add" | "swap";
  swappingName?: string;
  selectedIds: string[];
  onClose: () => void;
  onSelect: (installer: InstallerRecord) => void;
}

export function CompareInstallerPicker({
  open,
  mode,
  swappingName,
  selectedIds,
  onClose,
  onSelect,
}: CompareInstallerPickerProps) {
  const [query, setQuery] = React.useState("");
  const [city, setCity] = React.useState("");
  const [results, setResults] = React.useState<InstallerRecord[]>([]);
  const [total, setTotal] = React.useState<number>(0);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  React.useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (city) params.set("city", city);
        params.set("limit", "12");

        const res = await fetch(`/api/installers/search?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed to load installers");
        const data = (await res.json()) as {
          items?: InstallerRecord[];
          total?: number;
        };
        setResults(data.items ?? []);
        setTotal(data.total ?? 0);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Could not search installers right now. Try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, query.trim() ? 220 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, query, city]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-picker-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-[26px] border border-border bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <h2
              id="compare-picker-title"
              className="text-lg font-bold tracking-tight text-obsidian"
            >
              {mode === "swap" && swappingName
                ? `Swap ${swappingName}`
                : "Add a UK installer to compare"}
            </h2>
            <p className="mt-1 text-xs text-muted">
              Search by company name, UK postcode prefix (e.g. SW1A, M1, BS8),
              or city.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close installer search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-obsidian hover:text-obsidian cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search + City Filter Pills */}
        <div className="border-b border-border bg-canvas px-6 py-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search contractor name, postcode, or charger brand..."
              className="h-11 w-full rounded-full border border-border-strong bg-white pl-10 pr-4 text-sm text-obsidian placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            />
          </div>

          <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {QUICK_CITIES.map((c) => {
              const active = city === c.slug;
              return (
                <button
                  key={c.slug || "all"}
                  type="button"
                  onClick={() => setCity(c.slug)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                    active
                      ? "border-obsidian bg-obsidian text-white"
                      : "border-border bg-white text-obsidian/80 hover:border-obsidian hover:text-obsidian"
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {loading && results.length === 0 ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-teal" />
              <span>Searching UK installers...</span>
            </div>
          ) : error ? (
            <p className="py-10 text-center text-sm text-red-600">{error}</p>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-semibold text-obsidian">
                No matching installers found
              </p>
              <p className="mt-1 text-xs text-muted">
                Try a broader postcode prefix, another city, or clear your search.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="mb-2 flex items-center justify-between text-xs text-muted tabular-nums">
                <span>
                  Showing {results.length} of {total.toLocaleString("en-GB")} matching contractors
                </span>
                {loading ? (
                  <span className="inline-flex items-center gap-1 text-teal">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Updating
                  </span>
                ) : null}
              </div>

              {results.map((installer) => {
                const alreadyAdded = selectedIds.includes(installer.id);
                const schemes = installer.certifications
                  .slice(0, 3)
                  .map((c) => c.code)
                  .join(", ");

                return (
                  <button
                    key={installer.id}
                    type="button"
                    disabled={alreadyAdded}
                    onClick={() => {
                      onSelect(installer);
                      onClose();
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-2xl border p-3.5 text-left transition-colors",
                      alreadyAdded
                        ? "border-border bg-canvas opacity-65 cursor-not-allowed"
                        : "border-border bg-white hover:border-obsidian hover:bg-canvas cursor-pointer"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-obsidian text-xs font-bold text-aqua">
                        {installer.monogram}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-sm font-bold text-obsidian">
                            {installer.name.replace(" (Demo Listing)", "")}
                          </span>
                          {installer.verification.certificationIndependentlyVerified ? (
                            <span className="inline-flex items-center gap-0.5 rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-obsidian">
                              <ShieldCheck className="h-3 w-3 text-forest" />
                              Verified
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-teal" />
                            {installer.cityName}, {installer.region}
                          </span>
                          {schemes ? (
                            <span className="font-semibold text-obsidian/80">
                              {schemes}
                            </span>
                          ) : null}
                          <span className="tabular-nums">
                            {installer.postcodeAreas.slice(0, 4).join(", ")}
                            {installer.postcodeAreas.length > 4
                              ? ` +${installer.postcodeAreas.length - 4}`
                              : ""}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold",
                        alreadyAdded
                          ? "bg-mint/60 text-obsidian"
                          : "bg-obsidian text-white"
                      )}
                    >
                      {alreadyAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-forest" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5 text-aqua" />
                          {mode === "swap" ? "Swap in" : "Add"}
                        </>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
