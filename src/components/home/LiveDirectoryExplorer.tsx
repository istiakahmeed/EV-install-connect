"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug } from "@/lib/data/catalog";
import { CompanyAvatar } from "@/components/directory/CompanyAvatar";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";
import { cn } from "@/lib/utils/cn";

export interface ExplorerCityOption {
  slug: string;
  name: string;
  region: string;
  dnoName: string;
  dnoNote: string;
  postcodeAreas: string[];
  count: number;
}

interface LiveDirectoryExplorerProps {
  installers: InstallerRecord[];
  totalInstallersCount?: number;
  cities: ExplorerCityOption[];
}

export function LiveDirectoryExplorer({
  installers,
  totalInstallersCount,
  cities,
}: LiveDirectoryExplorerProps) {
  const [activeSlug, setActiveSlug] = React.useState<string>(
    cities[0]?.slug ?? "london"
  );
  const [showAllCities, setShowAllCities] = React.useState(false);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  const updateScrollState = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    if (showAllCities) return;
    updateScrollState();
    const el = scrollerRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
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

  function handleSelectCity(slug: string, buttonEl?: HTMLButtonElement | null) {
    setActiveSlug(slug);
    if (!showAllCities && buttonEl) {
      buttonEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }

  const activeCity =
    cities.find((c) => c.slug === activeSlug) ?? cities[0] ?? null;

  const cityInstallers = React.useMemo(() => {
    if (!activeCity) return installers.slice(0, 4);
    const matches = installers.filter((i) => i.citySlug === activeCity.slug);
    return [...matches]
      .sort((a, b) => {
        const score = (x: InstallerRecord) =>
          (x.verification.certificationIndependentlyVerified ? 8 : 0) +
          (x.contact.websiteUrl ? 4 : 0) +
          (x.contact.emailDisplay ? 2 : 0) +
          (x.contact.phoneDisplay ? 1 : 0);
        return score(b) - score(a);
      })
      .slice(0, 4);
  }, [installers, activeCity]);

  const grandTotal = totalInstallersCount ?? installers.length;

  if (!activeCity) return null;

  const previewPostcodes = activeCity.postcodeAreas.slice(0, 8);
  const extraPostcodes = Math.max(
    0,
    activeCity.postcodeAreas.length - previewPostcodes.length
  );

  return (
    <section
      id="explore-installers"
      aria-labelledby="explore-installers-heading"
      className="scroll-mt-16 border-b border-border bg-white py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bold Editorial Header + Spring City Hub Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="explore-installers-heading"
              className="text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-obsidian sm:text-5xl"
            >
              Explore UK coverage by city.
            </h2>
          </div>

          <Link
            href="/installers"
            className="inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 transition-colors hover:text-brand"
          >
            <span>
              {grandTotal > 0
                ? `Open full ${grandTotal.toLocaleString("en-GB")}-installer directory`
                : "Open UK installer directory"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Clean Scrollbar-Free UK City Hub Switcher with Arrow Controls + Expand Toggle */}
        <div
          className={cn(
            "mt-8 flex gap-2.5",
            showAllCities ? "items-start" : "items-center"
          )}
        >
          <div className="relative min-w-0 flex-1">
            {!showAllCities && canScrollLeft ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white via-white/90 to-transparent"
              />
            ) : null}

            {!showAllCities && canScrollRight ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white via-white/90 to-transparent"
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
              role="tablist"
              aria-label="Select a UK city hub"
            >
              {cities.map((c) => {
                const isActive = c.slug === activeCity.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={(e) => handleSelectCity(c.slug, e.currentTarget)}
                    className={cn(
                      "relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
                      isActive
                        ? "border border-obsidian text-aqua"
                        : "border border-border bg-canvas text-obsidian hover:border-obsidian/30 hover:bg-mint/45"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="city-spotlight-pill"
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-obsidian"
                      />
                    ) : null}
                    <span className="relative z-10">{c.name}</span>
                    <span
                      className={cn(
                        "relative z-10 text-[11px] tabular-nums",
                        isActive ? "text-white/70" : "text-muted"
                      )}
                    >
                      {c.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Navigation Arrows + Show All Toggle */}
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
                  : "border-border bg-canvas text-obsidian hover:border-obsidian hover:bg-white"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {showAllCities ? "Compact rail" : `All ${cities.length}`}
              </span>
            </button>
          </div>
        </div>

        {/* Swiss-Poster Split: Left #051919 Obsidian City DNO Poster (5 cols) + Right Magazine Contractor Roster (7 cols) */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCity.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-stretch"
          >
            {/* Left (5 cols): Sculptural #ADEED9 Mint City & DNO Poster Card */}
            <div className="flex flex-col justify-between rounded-[26px] bg-mint p-7 text-obsidian sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-obsidian">
                    {activeCity.region}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-obsidian/75 tabular-nums">
                    <Zap className="h-3.5 w-3.5 fill-current text-teal" aria-hidden="true" />
                    {activeCity.postcodeAreas.length} postcode areas
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-obsidian sm:text-5xl">
                  {activeCity.name}
                </h3>

                <p className="mt-2 text-sm font-bold text-obsidian/80">
                  DNO: {activeCity.dnoName}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-obsidian/80">
                  {activeCity.dnoNote}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {previewPostcodes.map((pc) => (
                    <span
                      key={pc}
                      className="rounded-full bg-white/85 px-2.5 py-0.5 text-xs font-bold text-obsidian tabular-nums"
                    >
                      {pc}
                    </span>
                  ))}
                  {extraPostcodes > 0 ? (
                    <span className="px-1.5 py-0.5 text-xs font-semibold text-obsidian/65 tabular-nums">
                      +{extraPostcodes} more
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-obsidian/15 pt-6">
                <Link
                  href={`/ev-charger-installers/${activeCity.slug}`}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full bg-obsidian px-5 text-xs font-bold text-white transition-colors hover:bg-forest"
                >
                  <span>Explore {activeCity.name} hub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                </Link>
                <Link
                  href={`/request-a-quote?notes=${encodeURIComponent(`Location: ${activeCity.name} (${activeCity.dnoName}).`)}`}
                  className="inline-flex h-11 items-center rounded-full bg-white/85 px-4 text-xs font-bold text-obsidian transition-colors hover:bg-white"
                >
                  Get {activeCity.name} quotes
                </Link>
              </div>
            </div>

            {/* Right (7 cols): Clean Hairline Editorial Contractor Index */}
            <div className="flex flex-col justify-between rounded-[26px] border border-border bg-canvas/55 p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4 text-xs">
                  <span className="font-bold text-obsidian">
                    Local contractors covering {activeCity.name}
                  </span>
                  <span className="font-medium text-muted tabular-nums">
                    {activeCity.count > cityInstallers.length
                      ? `Top ${cityInstallers.length} of ${activeCity.count.toLocaleString("en-GB")} listed`
                      : `${activeCity.count.toLocaleString("en-GB")} listed`}
                  </span>
                </div>

                {cityInstallers.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-base font-bold text-obsidian">
                      Onboarding verified {activeCity.name} installers
                    </p>
                    <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted">
                      Submit a quote request for your {activeCity.name} postcode
                      and our team will check coverage, or register your UK
                      electrical business for a free listing.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                      <Link
                        href={`/request-a-quote?notes=${encodeURIComponent(`Location: ${activeCity.name} (${activeCity.dnoName}).`)}`}
                        className="inline-flex h-10 items-center rounded-full bg-obsidian px-4 text-xs font-bold text-white transition-colors hover:bg-forest"
                      >
                        Request {activeCity.name} quotes
                      </Link>
                      <Link
                        href="/for-installers#register"
                        className="inline-flex h-10 items-center rounded-full border border-border-strong bg-white px-4 text-xs font-bold text-obsidian transition-colors hover:border-obsidian"
                      >
                        List your business
                      </Link>
                    </div>
                  </div>
                ) : (
                <ul className="divide-y divide-border">
                  {cityInstallers.map((installer) => {
                    const verified =
                      installer.verification.certificationIndependentlyVerified;
                    const cleanName = installer.name.replace(
                      " (Demo Listing)",
                      ""
                    );
                    const schemes = installer.certifications
                      .slice(0, 2)
                      .map((c) => c.code)
                      .join(" · ");
                    const brands = installer.chargerBrands
                      .slice(0, 3)
                      .map((b) => getBrandBySlug(b)?.name)
                      .filter(Boolean)
                      .join(", ");

                    return (
                      <li
                        key={installer.id}
                        className="group flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <Link
                            href={`/installers/${installer.slug}`}
                            aria-label={cleanName}
                            className="shrink-0 transition-transform group-hover:scale-[1.04]"
                          >
                            <CompanyAvatar
                              name={cleanName}
                              monogram={installer.monogram}
                              websiteUrl={installer.contact.websiteUrl}
                              email={installer.contact.emailDisplay}
                              size="md"
                            />
                          </Link>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={`/installers/${installer.slug}`}
                                className="truncate text-lg font-bold tracking-tight text-obsidian transition-colors group-hover:text-brand"
                              >
                                {cleanName}
                              </Link>
                              {verified ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-mint/70 px-2.5 py-0.5 text-[11px] font-bold text-obsidian">
                                  <ShieldCheck
                                    className="h-3 w-3 text-teal"
                                    aria-hidden="true"
                                  />
                                  {schemes || "Verified"}
                                </span>
                              ) : installer.verification.companyClaimed ? (
                                <span className="rounded-full bg-blush px-2.5 py-0.5 text-[11px] font-bold text-obsidian">
                                  Claimed
                                </span>
                              ) : (
                                <span className="rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-border">
                                  Unclaimed
                                </span>
                              )}
                            </div>

                            <p className="mt-1 truncate text-xs text-muted">
                              {brands ? <>{brands} &middot; </> : null}Postcodes{" "}
                              <span className="font-semibold text-obsidian/75 tabular-nums">
                                {installer.postcodeAreas.slice(0, 4).join(", ")}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
                          <CompareToggleButton
                            installer={installer}
                            compact
                            className="rounded-full px-3 py-1.5"
                          />
                          <Link
                            href={`/installers/${installer.slug}`}
                            aria-label={`View ${cleanName} profile`}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-canvas text-obsidian transition-colors group-hover:border-obsidian group-hover:bg-obsidian group-hover:text-aqua"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs">
                <span className="text-muted">
                  Shortlist up to 3 contractors to compare side-by-side.
                </span>
                <Link
                  href={`/installers?city=${activeCity.slug}`}
                  className="inline-flex items-center gap-1 font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand"
                >
                  <span>
                    {activeCity.count > cityInstallers.length
                      ? `View all ${activeCity.count.toLocaleString("en-GB")} ${activeCity.name} installers`
                      : `Filter ${activeCity.name} directory`}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
