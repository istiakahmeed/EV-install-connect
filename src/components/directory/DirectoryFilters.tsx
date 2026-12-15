"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { cn } from "@/lib/utils/cn";

export interface DirectoryFilterValues {
  q: string;
  city: string;
  service: string;
  brand: string;
  segment: string;
  verified: boolean;
  sort: string;
}

interface DirectoryFiltersProps {
  initial: DirectoryFilterValues;
  cities: Array<{ slug: string; name: string }>;
  totalResults: number;
}

export function DirectoryFilters({
  initial,
  cities,
  totalResults,
}: DirectoryFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [showAllCities, setShowAllCities] = React.useState(false);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const [values, setValues] = React.useState<DirectoryFilterValues>(initial);

  const updateScrollState = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    if (showAllCities) return;
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [showAllCities, cities.length, updateScrollState]);

  function scrollRail(direction: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

  React.useEffect(() => {
    setValues(initial);
  }, [initial]);

  const activeFilterCount = [
    values.q,
    values.city,
    values.service,
    values.brand,
    values.segment,
    values.verified ? "1" : "",
  ].filter(Boolean).length;

  const navigateWith = (next: DirectoryFilterValues) => {
    const params = new URLSearchParams();
    if (next.q.trim()) params.set("q", next.q.trim());
    if (next.city) params.set("city", next.city);
    if (next.service) params.set("service", next.service);
    if (next.brand) params.set("brand", next.brand);
    if (next.segment) params.set("segment", next.segment);
    if (next.verified) params.set("verified", "1");
    if (next.sort && next.sort !== "relevance") params.set("sort", next.sort);

    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/installers?${qs}` : "/installers");
    });
  };

  const updateField = <K extends keyof DirectoryFilterValues>(
    key: K,
    value: DirectoryFilterValues[K],
    immediate = true
  ) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (immediate) {
      navigateWith(next);
    }
  };

  const clearFilters = () => {
    const empty: DirectoryFilterValues = {
      q: "",
      city: "",
      service: "",
      brand: "",
      segment: "",
      verified: false,
      sort: "relevance",
    };
    setValues(empty);
    startTransition(() => {
      router.push("/installers");
    });
  };

  const activeBrandLabel = values.brand
    ? CHARGER_BRANDS.find((b) => b.slug === values.brand)?.name
    : null;
  const activeServiceLabel = values.service
    ? SERVICE_CATEGORIES.find((s) => s.slug === values.service)?.shortName
    : null;

  return (
    <div className="space-y-4">
      {/* Clean Scrollbar-Free UK City Quick-Filter Rail */}
      <div
        className={cn(
          "flex gap-2.5",
          showAllCities ? "items-start" : "items-center"
        )}
      >
        <div className="relative min-w-0 flex-1">
          {!showAllCities && canScrollLeft ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas via-canvas/90 to-transparent"
            />
          ) : null}

          {!showAllCities && canScrollRight ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-canvas via-canvas/90 to-transparent"
            />
          ) : null}

          <div
            ref={scrollerRef}
            onScroll={updateScrollState}
            className={cn(
              "flex items-center gap-2 py-1.5 px-0.5",
              showAllCities
                ? "flex-wrap"
                : "no-scrollbar overflow-x-auto scroll-smooth"
            )}
            role="group"
            aria-label="Quick filter by UK city"
          >
            <button
              type="button"
              onClick={() => updateField("city", "")}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
                values.city === ""
                  ? "border-obsidian bg-obsidian text-aqua"
                  : "border-border bg-white text-obsidian hover:border-obsidian/35 hover:bg-mint/45"
              )}
            >
              All UK
            </button>
            {cities.map((c) => {
              const isCityActive = values.city === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={(e) => {
                    if (!showAllCities) {
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }
                    updateField("city", isCityActive ? "" : c.slug);
                  }}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
                    isCityActive
                      ? "border-obsidian bg-obsidian text-aqua"
                      : "border-border bg-white text-obsidian hover:border-obsidian/35 hover:bg-mint/45"
                  )}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {!showAllCities ? (
            <>
              <button
                type="button"
                onClick={() => scrollRail("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll UK cities left"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-obsidian transition-colors hover:border-obsidian hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("right")}
                disabled={!canScrollRight}
                aria-label="Scroll UK cities right"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-obsidian transition-colors hover:border-obsidian hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={() => setShowAllCities((prev) => !prev)}
            aria-expanded={showAllCities}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors cursor-pointer",
              showAllCities
                ? "border-obsidian bg-obsidian text-aqua"
                : "border-border bg-white text-obsidian hover:border-obsidian hover:bg-canvas"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {showAllCities ? "Compact rail" : `All ${cities.length}`}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-[26px] border border-border-strong bg-white p-4 shadow-[0_16px_42px_-26px_rgba(5,25,25,0.16)] sm:p-6">
      {/* Top Capsule Search & Sort Row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigateWith(values);
        }}
        role="search"
        aria-label="Filter EV charger installers"
        className="flex flex-col gap-3 md:flex-row md:items-center"
      >
        <div className="relative flex-1">
          <label htmlFor="directory-search-input" className="sr-only">
            Search by company name, city, or UK postcode
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-teal"
            aria-hidden="true"
          />
          <input
            id="directory-search-input"
            type="text"
            value={values.q}
            onChange={(e) => updateField("q", e.target.value, false)}
            placeholder="Search UK postcode (e.g. SW1A, M1), city, or contractor..."
            className="h-12 w-full rounded-full border border-border-strong bg-canvas pl-11 pr-4 text-sm font-medium text-obsidian placeholder:font-normal placeholder:text-muted focus:border-obsidian focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center rounded-full bg-teal px-6 text-xs font-bold text-obsidian transition-colors hover:bg-aqua cursor-pointer"
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-white px-4 text-xs font-bold text-obsidian md:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-obsidian px-1.5 py-0.5 text-[10px] text-aqua tabular-nums">
                {activeFilterCount}
              </span>
            ) : null}
          </button>

          <div className="relative">
            <label htmlFor="directory-sort" className="sr-only">
              Sort listings
            </label>
            <select
              id="directory-sort"
              value={values.sort}
              onChange={(e) => updateField("sort", e.target.value)}
              className="h-12 appearance-none rounded-full border border-border-strong bg-white pl-4 pr-9 text-xs font-bold text-obsidian focus:border-obsidian focus:outline-none cursor-pointer"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="verified_first">Sort: Verified first</option>
              <option value="recently_updated">Sort: Recently updated</option>
              <option value="name_asc">Sort: Name (A–Z)</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </div>
      </form>

      {/* Facet Dropdowns + Verified Pill */}
      <div
        className={cn(
          "mt-4 border-t border-border pt-4",
          mobileOpen ? "block" : "hidden md:block"
        )}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              id: "filter-city",
              label: "UK City",
              value: values.city,
              onChange: (v: string) => updateField("city", v),
              options: [
                { value: "", label: "All UK cities" },
                ...cities.map((c) => ({ value: c.slug, label: c.name })),
              ],
            },
            {
              id: "filter-service",
              label: "Service",
              value: values.service,
              onChange: (v: string) => updateField("service", v),
              options: [
                { value: "", label: "All services" },
                ...SERVICE_CATEGORIES.map((s) => ({
                  value: s.slug,
                  label: s.shortName,
                })),
              ],
            },
            {
              id: "filter-brand",
              label: "Charger brand",
              value: values.brand,
              onChange: (v: string) => updateField("brand", v),
              options: [
                { value: "", label: "All brands" },
                ...CHARGER_BRANDS.map((b) => ({
                  value: b.slug,
                  label: b.name,
                })),
              ],
            },
            {
              id: "filter-segment",
              label: "Sector",
              value: values.segment,
              onChange: (v: string) => updateField("segment", v),
              options: [
                { value: "", label: "Home & commercial" },
                { value: "residential", label: "Residential" },
                { value: "commercial", label: "Commercial" },
              ],
            },
          ].map((field) => (
            <div key={field.id} className="relative">
              <label
                htmlFor={field.id}
                className="mb-1 block text-[11px] font-bold text-muted"
              >
                {field.label}
              </label>
              <div className="relative">
                <select
                  id={field.id}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="h-10 w-full appearance-none rounded-xl border border-border-strong bg-canvas pl-3 pr-8 text-xs font-semibold text-obsidian focus:border-obsidian focus:bg-white focus:outline-none cursor-pointer"
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
              </div>
            </div>
          ))}

          <div className="flex items-end">
            <button
              type="button"
              aria-pressed={values.verified}
              onClick={() => updateField("verified", !values.verified)}
              className={cn(
                "inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors cursor-pointer",
                values.verified
                  ? "border-obsidian bg-obsidian text-aqua"
                  : "border-border-strong bg-canvas text-obsidian hover:border-obsidian"
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Scheme verified only</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-muted tabular-nums">
              {isPending ? (
                <span className="font-semibold text-brand">Updating results...</span>
              ) : (
                <>
                  Showing{" "}
                  <span className="font-bold text-obsidian">
                    {totalResults.toLocaleString("en-GB")}
                  </span>{" "}
                  {totalResults === 1 ? "UK contractor" : "UK contractors"}
                </>
              )}
            </p>
            {values.q.trim() ? (
              <button
                type="button"
                onClick={() => updateField("q", "")}
                className="inline-flex items-center gap-1 rounded-full bg-mint/70 px-2.5 py-0.5 font-bold text-obsidian cursor-pointer"
              >
                <span>&ldquo;{values.q.trim()}&rdquo;</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {activeBrandLabel ? (
              <button
                type="button"
                onClick={() => updateField("brand", "")}
                className="inline-flex items-center gap-1 rounded-full bg-mint/70 px-2.5 py-0.5 font-bold text-obsidian cursor-pointer"
              >
                <span>{activeBrandLabel}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
            {activeServiceLabel ? (
              <button
                type="button"
                onClick={() => updateField("service", "")}
                className="inline-flex items-center gap-1 rounded-full bg-mint/70 px-2.5 py-0.5 font-bold text-obsidian cursor-pointer"
              >
                <span>{activeServiceLabel}</span>
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {activeFilterCount > 0 ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset all filters
            </button>
          ) : null}
        </div>
      </div>
      </div>
    </div>
  );
}
