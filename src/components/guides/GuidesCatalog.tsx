"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GuideArticle, GuideCategory } from "@/types/guide";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { cn } from "@/lib/utils/cn";

export function GuidesCatalog({ guides }: { guides: GuideArticle[] }) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "all" | GuideCategory
  >("all");

  const categories = React.useMemo(() => {
    const counts = new Map<GuideCategory, number>();
    for (const g of guides) {
      counts.set(g.category, (counts.get(g.category) ?? 0) + 1);
    }
    return [...counts.entries()];
  }, [guides]);

  const filtered = React.useMemo(
    () =>
      selectedCategory === "all"
        ? guides
        : guides.filter((g) => g.category === selectedCategory),
    [guides, selectedCategory]
  );

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter UK EV guides by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
            selectedCategory === "all"
              ? "border-obsidian bg-obsidian text-aqua"
              : "border-border bg-white text-obsidian hover:border-obsidian/40 hover:bg-mint/35"
          )}
        >
          <span>All guides</span>
          <span
            className={cn(
              "font-mono text-[11px] tabular-nums",
              selectedCategory === "all" ? "text-mint" : "text-muted"
            )}
          >
            {guides.length}
          </span>
        </button>

        {categories.map(([cat, count]) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors cursor-pointer",
                active
                  ? "border-obsidian bg-obsidian text-aqua"
                  : "border-border bg-white text-obsidian hover:border-obsidian/40 hover:bg-mint/35"
              )}
            >
              <span>{cat}</span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums",
                  active ? "text-mint" : "text-muted"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Featured Blush Lead Poster */}
      {lead ? (
        <Link
          href={`/guides/${lead.slug}`}
          className="group grid gap-6 rounded-[28px] bg-blush p-7 text-obsidian transition-transform duration-200 hover:-translate-y-0.5 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-white px-3 py-1 font-bold text-obsidian">
                Featured &middot; {lead.category}
              </span>
              <span className="font-semibold text-obsidian/70 tabular-nums">
                {lead.readingTimeMinutes} min read
              </span>
              <span className="font-semibold text-obsidian/65 tabular-nums">
                Updated {formatIsoDateUk(lead.updatedAt)}
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-obsidian transition-colors group-hover:text-brand sm:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-obsidian/80 sm:text-base">
              {lead.directAnswer}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-obsidian/15 pt-4 lg:col-span-4 lg:justify-end lg:border-t-0 lg:pt-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-5 py-2.5 text-xs font-bold text-white transition-colors group-hover:bg-forest">
              <span>Read full guide</span>
              <ArrowUpRight className="h-4 w-4 text-aqua" aria-hidden="true" />
            </span>
          </div>
        </Link>
      ) : null}

      {/* Remaining Guides Grid */}
      {rest.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((guide, idx) => {
            const isMint = idx === 1 || idx === 6;
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className={cn(
                  "group flex flex-col justify-between rounded-[26px] p-7 transition-all duration-200 hover:-translate-y-0.5",
                  isMint
                    ? "bg-mint text-obsidian"
                    : "border border-border bg-white text-obsidian hover:border-obsidian/30"
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 font-bold",
                        isMint
                          ? "bg-white text-obsidian"
                          : "bg-canvas text-brand"
                      )}
                    >
                      {guide.category}
                    </span>
                    <span className="font-semibold opacity-70 tabular-nums">
                      {guide.readingTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold leading-snug tracking-tight text-obsidian">
                    {guide.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed opacity-80">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-obsidian/12 pt-4 text-xs font-bold">
                  <span className="opacity-70 tabular-nums">
                    Updated {formatIsoDateUk(guide.updatedAt)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span>Read guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
