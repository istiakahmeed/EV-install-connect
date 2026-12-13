"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { extractOutwardCode, extractPostcodeArea } from "@/lib/utils/postcode";
import { cn } from "@/lib/utils/cn";

export interface SearchSuggestionCity {
  slug: string;
  name: string;
  region: string;
  postcodeSample: string;
  postcodeAreas?: string[];
  dnoName?: string;
}

export interface SearchSuggestionOption {
  slug: string;
  name: string;
}

interface InstallerSearchProps {
  cities: SearchSuggestionCity[];
  services: SearchSuggestionOption[];
  variant?: "default" | "capsule";
  onCityPreviewChange?: (citySlug: string) => void;
  onQueryChange?: (rawQuery: string) => void;
  className?: string;
}

export function InstallerSearch({
  cities,
  services,
  variant = "default",
  onCityPreviewChange,
  onQueryChange,
  className,
}: InstallerSearchProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [service, setService] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(-1);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  const detectedPostcodeArea = React.useMemo(
    () => extractPostcodeArea(query),
    [query]
  );

  const detectedOutwardCode = React.useMemo(
    () => extractOutwardCode(query),
    [query]
  );

  const filteredCities = React.useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return cities.slice(0, 7);

    const upperArea = detectedPostcodeArea?.toUpperCase() ?? null;
    const isShortAlpha = /^[a-z]{1,2}$/i.test(trimmed);

    return cities
      .filter((c) => {
        if (
          c.name.toLowerCase().includes(trimmed) ||
          c.region.toLowerCase().includes(trimmed) ||
          c.postcodeSample.toLowerCase().includes(trimmed) ||
          (c.dnoName && c.dnoName.toLowerCase().includes(trimmed))
        ) {
          return true;
        }
        if (
          upperArea &&
          c.postcodeAreas?.some((a) => a.toUpperCase() === upperArea)
        ) {
          return true;
        }
        if (
          isShortAlpha &&
          c.postcodeAreas?.some((a) => a.toLowerCase().startsWith(trimmed))
        ) {
          return true;
        }
        return false;
      })
      .slice(0, 7);
  }, [cities, query, detectedPostcodeArea]);

  // Press "/" anywhere outside form inputs to jump straight into search
  React.useEffect(() => {
    if (variant !== "capsule") return;
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
      setOpen(true);
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [variant]);

  // Live-sync Hero DNO card whenever typing matches a UK city or postcode
  React.useEffect(() => {
    if (!onCityPreviewChange || !query.trim()) return;
    const topMatch = filteredCities[0];
    if (topMatch) {
      onCityPreviewChange(topMatch.slug);
    }
  }, [query, filteredCities, onCityPreviewChange]);

  React.useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const submitSearch = (overrideCitySlug?: string, overrideRawQuery?: string) => {
    const params = new URLSearchParams();
    if (overrideCitySlug) {
      params.set("city", overrideCitySlug);
    } else {
      const effectiveQuery = (overrideRawQuery ?? query).trim();
      if (effectiveQuery) {
        const exactCity = cities.find(
          (c) => c.name.toLowerCase() === effectiveQuery.toLowerCase()
        );
        if (exactCity) {
          params.set("city", exactCity.slug);
        } else {
          params.set("q", effectiveQuery);
        }
      }
    }
    if (service) {
      params.set("service", service);
    }
    setOpen(false);
    const qs = params.toString();
    router.push(qs ? `/installers?${qs}` : "/installers");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      setOpen(true);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = prev < filteredCities.length - 1 ? prev + 1 : 0;
        const city = filteredCities[next];
        if (city && onCityPreviewChange) onCityPreviewChange(city.slug);
        return next;
      });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => {
        const next = prev > 0 ? prev - 1 : filteredCities.length - 1;
        const city = filteredCities[next];
        if (city && onCityPreviewChange) onCityPreviewChange(city.slug);
        return next;
      });
    } else if (
      e.key === "Enter" &&
      activeIndex >= 0 &&
      filteredCities[activeIndex]
    ) {
      e.preventDefault();
      const selected = filteredCities[activeIndex];
      setQuery(selected.name);
      submitSearch(selected.slug);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  const showDropdown =
    open && (filteredCities.length > 0 || Boolean(detectedOutwardCode));

  if (variant === "capsule") {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitSearch();
        }}
        role="search"
        aria-label="Search EV charger installers"
        className={cn(
          "rounded-2xl border border-border-strong bg-white p-2 shadow-[0_14px_40px_-18px_rgba(5,25,25,0.16)] transition-all duration-200 focus-within:border-obsidian/45 focus-within:shadow-[0_18px_46px_-18px_rgba(5,25,25,0.24)] md:rounded-full md:p-1.5",
          className
        )}
      >
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
          {/* Location input */}
          <div ref={containerRef} className="relative flex-1">
            <label htmlFor="hero-location-search" className="sr-only">
              City or UK postcode
            </label>
            <MapPin
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-teal"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="hero-location-search"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onQueryChange?.(e.target.value);
                setOpen(true);
                setActiveIndex(-1);
              }}
              onFocus={() => {
                setFocused(true);
                setOpen(true);
              }}
              onBlur={() => setFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder="Enter UK postcode or city (e.g. SW1A, M1, Leeds)"
              autoComplete="postal-code"
              role="combobox"
              aria-expanded={showDropdown}
              aria-controls={listboxId}
              aria-autocomplete="list"
              className="h-12 w-full rounded-xl bg-transparent pl-11 pr-10 text-sm font-medium text-forest placeholder:font-normal placeholder:text-muted focus:outline-none md:rounded-full"
            />

            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  onQueryChange?.("");
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-obsidian cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : !focused ? (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded border border-border bg-canvas font-mono text-[11px] font-medium text-muted md:inline-flex"
              >
                /
              </kbd>
            ) : null}

            {showDropdown ? (
              <div
                id={listboxId}
                role="listbox"
                aria-label="UK locations"
                className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-border-strong bg-white py-1.5 shadow-xl"
              >
                <div className="flex items-center justify-between px-4 py-1.5 text-[11px] font-semibold text-muted">
                  <span>
                    {detectedPostcodeArea
                      ? `Matched "${detectedPostcodeArea}" postcode region`
                      : "UK locations"}
                  </span>
                  {detectedOutwardCode ? (
                    <span className="font-mono text-[10px] text-obsidian tabular-nums">
                      {detectedOutwardCode}
                    </span>
                  ) : null}
                </div>

                {filteredCities.length > 0 ? (
                  <ul>
                    {filteredCities.map((city, idx) => (
                      <li
                        key={city.slug}
                        role="option"
                        aria-selected={idx === activeIndex}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => {
                            setActiveIndex(idx);
                            onCityPreviewChange?.(city.slug);
                          }}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setQuery(city.name);
                            submitSearch(city.slug);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors cursor-pointer",
                            idx === activeIndex
                              ? "bg-mint/45 text-forest font-medium"
                              : "text-ink hover:bg-tint"
                          )}
                        >
                          <div className="min-w-0">
                            <span>
                              {city.name}{" "}
                              <span className="text-xs text-muted">
                                {city.dnoName ?? city.region}
                              </span>
                            </span>
                          </div>
                          <span className="shrink-0 text-xs text-muted tabular-nums">
                            {city.postcodeSample}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {detectedOutwardCode ? (
                  <div className="mt-1 border-t border-border px-2 pt-1.5 pb-0.5">
                    <button
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        submitSearch(undefined, query.trim());
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold text-obsidian transition-colors hover:bg-mint/45 cursor-pointer"
                    >
                      <span>
                        Search all installers covering{" "}
                        <span className="underline decoration-teal underline-offset-2 tabular-nums">
                          {query.trim().toUpperCase()}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div
            aria-hidden="true"
            className="hidden h-7 w-px bg-border md:block"
          />

          {/* Service select */}
          <div className="relative md:w-64">
            <label htmlFor="hero-service-select" className="sr-only">
              Installation service
            </label>
            <SlidersHorizontal
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <select
              id="hero-service-select"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="h-12 w-full appearance-none rounded-xl bg-transparent pl-10 pr-9 text-sm text-ink focus:outline-none cursor-pointer md:rounded-full"
            >
              <option value="">All installation services</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-teal px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-aqua focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 cursor-pointer md:rounded-full"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Find installers</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submitSearch();
      }}
      role="search"
      aria-label="Search EV charger installers"
      className={cn(
        "rounded-lg border border-border-strong bg-white p-2.5 shadow-sm",
        className
      )}
    >
      <div className="grid gap-2.5 sm:grid-cols-12">
        <div ref={containerRef} className="relative sm:col-span-6">
          <label htmlFor="hero-location-search" className="sr-only">
            City or UK postcode
          </label>
          <MapPin
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="hero-location-search"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="City or UK postcode (e.g. SW1A or Leeds)"
            autoComplete="postal-code"
            role="combobox"
            aria-expanded={open && filteredCities.length > 0}
            aria-controls={listboxId}
            aria-autocomplete="list"
            className="h-11 w-full rounded-md border border-border bg-canvas pl-10 pr-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="hero-service-select" className="sr-only">
            Installation service
          </label>
          <select
            id="hero-service-select"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="h-11 w-full rounded-md border border-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
          >
            <option value="">All installation services</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" variant="secondary" size="md" className="w-full">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Search</span>
          </Button>
        </div>
      </div>
    </form>
  );
}
