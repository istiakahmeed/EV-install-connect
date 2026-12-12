"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";
import { Button } from "@/components/ui/Button";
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
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [values, setValues] = React.useState<DirectoryFilterValues>(initial);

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
    router.push(qs ? `/installers?${qs}` : "/installers");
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
    router.push("/installers");
  };

  return (
    <div className="space-y-4">
      {/* Top search & sort bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigateWith(values);
        }}
        role="search"
        aria-label="Filter EV charger installers"
        className="flex flex-col gap-3 rounded-lg border border-border bg-white p-4 md:flex-row md:items-center"
      >
        <div className="relative flex-1">
          <label htmlFor="directory-search-input" className="sr-only">
            Search by company name, city, or UK postcode
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="directory-search-input"
            type="text"
            value={values.q}
            onChange={(e) => updateField("q", e.target.value, false)}
            placeholder="Search by city, UK postcode (e.g. M1, BS8), or company"
            className="h-10 w-full rounded-md border border-border-strong bg-canvas pl-10 pr-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button type="submit" variant="primary" size="sm">
            Apply search
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-border-strong bg-white px-3 text-sm font-medium text-forest hover:bg-tint md:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-forest px-1.5 py-0.5 text-[11px] text-white tabular-nums">
                {activeFilterCount}
              </span>
            ) : null}
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="directory-sort" className="text-xs text-muted">
              Sort
            </label>
            <select
              id="directory-sort"
              value={values.sort}
              onChange={(e) => updateField("sort", e.target.value)}
              className="h-9 rounded-md border border-border-strong bg-white px-2.5 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              <option value="relevance">Relevance</option>
              <option value="verified_first">Verified first</option>
              <option value="recently_updated">Recently updated</option>
              <option value="name_asc">Name (A–Z)</option>
            </select>
          </div>
        </div>
      </form>

      {/* Faceted filters */}
      <div
        className={cn(
          "rounded-lg border border-border bg-white p-4",
          mobileOpen ? "block" : "hidden md:block"
        )}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label
              htmlFor="filter-city"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Location
            </label>
            <select
              id="filter-city"
              value={values.city}
              onChange={(e) => updateField("city", e.target.value)}
              className="h-9 w-full rounded-md border border-border-strong bg-white px-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="">All UK cities</option>
              {cities.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-service"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Installation service
            </label>
            <select
              id="filter-service"
              value={values.service}
              onChange={(e) => updateField("service", e.target.value)}
              className="h-9 w-full rounded-md border border-border-strong bg-white px-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="">All services</option>
              {SERVICE_CATEGORIES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-brand"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Charger brand
            </label>
            <select
              id="filter-brand"
              value={values.brand}
              onChange={(e) => updateField("brand", e.target.value)}
              className="h-9 w-full rounded-md border border-border-strong bg-white px-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="">All brands</option>
              {CHARGER_BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-segment"
              className="mb-1 block text-xs font-medium text-muted"
            >
              Customer type
            </label>
            <select
              id="filter-segment"
              value={values.segment}
              onChange={(e) => updateField("segment", e.target.value)}
              className="h-9 w-full rounded-md border border-border-strong bg-white px-2.5 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="">Residential &amp; commercial</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex h-9 w-full items-center gap-2 rounded-md border border-border bg-canvas px-3 text-sm text-ink cursor-pointer hover:border-forest/40">
              <input
                type="checkbox"
                checked={values.verified}
                onChange={(e) => updateField("verified", e.target.checked)}
                className="h-4 w-4 rounded border-border-strong accent-brand"
              />
              <span className="truncate">Verified credentials only</span>
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
          <p className="text-muted tabular-nums">
            Showing <span className="font-semibold text-forest">{totalResults}</span>{" "}
            {totalResults === 1 ? "matching listing" : "matching listings"}
          </p>
          {activeFilterCount > 0 ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-medium text-brand hover:text-forest transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all filters
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
