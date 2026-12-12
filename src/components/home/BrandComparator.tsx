"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CHARGER_BRANDS } from "@/lib/data/catalog";
import { cn } from "@/lib/utils/cn";

export function BrandComparator() {
  const [selectedSlug, setSelectedSlug] = React.useState(
    CHARGER_BRANDS[0]!.slug
  );
  const selected =
    CHARGER_BRANDS.find((b) => b.slug === selectedSlug) ?? CHARGER_BRANDS[0]!;

  return (
    <section className="border-b border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Visual Anchor: Commercial & Multi-Bay UK EV Photography (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] border border-border bg-white shadow-[0_20px_50px_-28px_rgba(5,25,25,0.22)]">
              <div className="relative aspect-[4/3] w-full bg-tint">
                <Image
                  src="/images/commercial-workplace-uk.jpg"
                  alt="Dual-socket commercial EV pedestal chargers installed along a modern UK workplace car park"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-3 bg-white px-5 py-4 text-xs">
                <div>
                  <p className="font-bold text-obsidian">
                    Home &amp; Commercial Hardware
                  </p>
                  <p className="text-muted">
                    UK Smart Charge Points Regulations compliant
                  </p>
                </div>
                <span className="rounded-full bg-mint/65 px-3 py-1 font-semibold text-obsidian">
                  8 UK brands
                </span>
              </div>
            </div>
          </div>

          {/* Right Sculptural Brand Matrix + Live Detail Strip (7 cols) */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-obsidian sm:text-4xl">
              Compare leading UK EV charger brands
            </h2>
            <p className="mt-2.5 max-w-xl text-base text-muted">
              Select a brand to see where it excels—from dynamic UK energy
              tariffs to solar PV integration and multi-bay load sharing.
            </p>

            {/* 4x2 Sculptural Brand Matrix */}
            <div
              className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
              role="tablist"
              aria-label="UK EV charger brands"
            >
              {CHARGER_BRANDS.map((brand) => {
                const isActive = brand.slug === selected.slug;
                return (
                  <button
                    key={brand.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSlug(brand.slug)}
                    className={cn(
                      "flex flex-col items-start justify-between rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                      isActive
                        ? "border-obsidian bg-obsidian text-white shadow-sm"
                        : "border-border bg-white text-obsidian hover:border-teal hover:bg-mint/30"
                    )}
                  >
                    <span className="text-sm font-bold">{brand.name}</span>
                    <span
                      className={cn(
                        "mt-1 text-[11px]",
                        isActive ? "text-aqua" : "text-muted"
                      )}
                    >
                      {brand.origin}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Selected Brand Editorial Panel */}
            <div className="mt-4 rounded-[22px] border border-border bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-bold text-obsidian">
                  {selected.name}
                </h3>
                <span className="rounded-full bg-mint/70 px-3 py-1 text-xs font-semibold text-obsidian">
                  {selected.typicalUse}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                {selected.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                <Link
                  href={`/installers?brand=${selected.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-xs font-bold text-obsidian hover:bg-aqua transition-colors"
                >
                  Find {selected.name} installers
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/guides/how-to-choose-a-home-ev-charger"
                  className="text-xs font-semibold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand"
                >
                  Read home charger buyer&apos;s guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
