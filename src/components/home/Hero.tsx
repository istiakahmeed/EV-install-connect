"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Zap } from "lucide-react";
import {
  InstallerSearch,
  type SearchSuggestionCity,
  type SearchSuggestionOption,
} from "@/components/home/InstallerSearch";
import { cn } from "@/lib/utils/cn";

export interface DnoCityLookup {
  slug: string;
  name: string;
  dnoName: string;
  postcodeAreas: string[];
}

interface HeroProps {
  cities: SearchSuggestionCity[];
  services: SearchSuggestionOption[];
  dnoLookup: DnoCityLookup[];
}

const QUICK_POSTCODES = [
  { code: "SW1A", citySlug: "london" },
  { code: "M1", citySlug: "manchester" },
  { code: "B1", citySlug: "birmingham" },
  { code: "EH1", citySlug: "edinburgh" },
  { code: "BS8", citySlug: "bristol" },
] as const;

export function Hero({ cities, services, dnoLookup }: HeroProps) {
  const [selectedSlug, setSelectedSlug] = React.useState<string>("london");
  const activeDno =
    dnoLookup.find((c) => c.slug === selectedSlug) ?? dnoLookup[0] ?? null;

  return (
    <section className="border-b border-border bg-white pb-14 pt-10 sm:pb-18 sm:pt-14 lg:pb-20 lg:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Typographic Stage */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="lg:col-span-8"
          >
            <h1 className="text-[2.6rem] font-bold leading-[1.01] tracking-[-0.04em] text-obsidian sm:text-[3.75rem] lg:text-[4.35rem]">
              Find Trusted EV Charger Installers Near You
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.05, ease: "easeOut" }}
            className="lg:col-span-4 lg:pb-1"
          >
            <p className="text-base leading-relaxed text-ink/75">
              Compare local UK electrical contractors by postcode coverage,
              charger brand expertise, and independently checked qualifications.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-1 text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand transition-colors"
              >
                Request free quotes
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/for-installers#register"
                className="text-muted hover:text-obsidian transition-colors"
              >
                List your business
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Sculpted Capsule Search Console */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.08, ease: "easeOut" }}
          className="mt-8 lg:mt-10"
        >
          <InstallerSearch
            cities={cities}
            services={services}
            variant="capsule"
          />
          <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-2 px-1 text-xs">
            <span className="text-muted">Jump to city:</span>
            {cities.map((c) => (
              <Link
                key={c.slug}
                href={`/ev-charger-installers/${c.slug}`}
                className="rounded-full bg-canvas px-2.5 py-1 font-medium text-forest ring-1 ring-border transition-colors hover:bg-mint/55 hover:ring-teal"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Gallery-Grade 3-Piece Asymmetric Palette Collage */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.12, ease: "easeOut" }}
          className="mt-10 grid gap-4 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Piece 1 (6 cols): Bright, un-muddied architectural UK photography */}
          <div className="relative min-h-[290px] overflow-hidden rounded-[22px] border border-border bg-tint sm:min-h-[360px] lg:col-span-6">
            <Image
              src="/images/hero-residential-uk.jpg"
              alt="Residential EV wallbox charger neatly installed on a British brick home driveway next to an electric vehicle"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-obsidian shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
              <span>7kW Smart Home &amp; Solar Installations</span>
            </div>
          </div>

          {/* Piece 2 (3 cols): Luminous #ADEED9 Mint Swiss-Poster Interactive DNO Card */}
          {activeDno ? (
            <div className="flex flex-col justify-between rounded-[22px] bg-mint p-6 text-obsidian lg:col-span-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-obsidian text-aqua">
                    <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-semibold text-obsidian/70">
                    UK DNO Lookup
                  </span>
                </div>

                <p className="mt-5 text-xs font-medium text-obsidian/75">
                  Select postcode prefix
                </p>
                <div
                  className="mt-2 flex flex-wrap gap-1.5"
                  role="group"
                  aria-label="Preview UK postcode DNO"
                >
                  {QUICK_POSTCODES.map((item) => {
                    const isActive = item.citySlug === activeDno.slug;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setSelectedSlug(item.citySlug)}
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors cursor-pointer",
                          isActive
                            ? "bg-obsidian text-aqua"
                            : "bg-white/75 text-obsidian hover:bg-white"
                        )}
                      >
                        {item.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border-t border-obsidian/15 pt-4">
                <p className="text-[11px] font-medium text-obsidian/70">
                  {activeDno.name} network operator
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-obsidian">
                  {activeDno.dnoName}
                </p>
                <Link
                  href={`/ev-charger-installers/${activeDno.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-obsidian/40 underline-offset-4 hover:decoration-obsidian"
                >
                  See {activeDno.name} installers
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : null}

          {/* Piece 3 (3 cols): Stacked Warm #FFEDF3 Blush + Deep #051919 Obsidian Duo */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
            {/* Warm #FFEDF3 Blush Verification Promise Tile */}
            <div className="flex flex-col justify-between rounded-[22px] bg-blush p-5 text-obsidian">
              <div>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-obsidian">
                  4 checks.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-obsidian/75">
                  Every listing separates ownership, registration, scheme
                  status, and contact checks.
                </p>
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5 text-[11px] font-semibold text-obsidian">
                {["Claimed", "Registered", "NICEIC / OZEV", "Confirmed"].map(
                  (label) => (
                    <li
                      key={label}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1"
                    >
                      <Check
                        className="h-3 w-3 text-teal"
                        aria-hidden="true"
                      />
                      {label}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Deep #051919 Obsidian + #56DFCF Aqua Workplace Tile */}
            <Link
              href="/installers?service=workplace-commercial-charging"
              className="group flex flex-col justify-between rounded-[22px] bg-obsidian p-5 text-white transition-colors hover:bg-forest"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-aqua/15 px-2.5 py-0.5 text-[11px] font-semibold text-aqua">
                  Workplace &amp; Fleet
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-aqua transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                  Commercial car parks &amp; OZEV WCS
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Three-phase load balancing and multi-bay AC/DC installers.
                </p>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
