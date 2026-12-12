import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { GuideArticle } from "@/types/guide";
import { formatIsoDateUk } from "@/lib/utils/postcode";

export function GuidesPreview({ guides }: { guides: GuideArticle[] }) {
  const lead = guides[0];
  const rest = guides.slice(1, 5);

  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-obsidian sm:text-4xl">
              UK EV charging guides &amp; standards
            </h2>
            <p className="mt-2 text-base text-muted">
              Factually sourced answers referencing GOV.UK, OZEV, IET Wiring
              Regulations, and regional DNOs.
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand transition-colors"
          >
            View all guides
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Magazine Editorial Split: Warm #FFEDF3 Blush Lead Poster + Borderless Reading List */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {lead ? (
            <Link
              href={`/guides/${lead.slug}`}
              className="group flex flex-col justify-between rounded-[26px] bg-blush p-7 text-obsidian transition-transform duration-200 hover:-translate-y-0.5 sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-white px-3 py-1 font-semibold text-obsidian">
                    {lead.category}
                  </span>
                  <span className="font-medium text-obsidian/70 tabular-nums">
                    {lead.readingTimeMinutes} min read
                  </span>
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-[-0.025em] text-obsidian group-hover:text-brand transition-colors sm:text-3xl">
                  {lead.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-obsidian/80">
                  {lead.directAnswer}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-obsidian/15 pt-5 text-xs">
                <span className="text-obsidian/70 tabular-nums">
                  Updated {formatIsoDateUk(lead.updatedAt)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-obsidian px-4 py-2 font-semibold text-white group-hover:bg-forest transition-colors">
                  Read guide
                  <ArrowUpRight className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ) : null}

          <ul className="divide-y divide-border border-y border-border lg:col-span-7">
            {rest.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="group flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-canvas/70 sm:flex-row sm:items-center sm:px-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-semibold text-brand">
                        {guide.category}
                      </span>
                      <span className="text-muted tabular-nums">
                        {guide.readingTimeMinutes} min &middot;{" "}
                        {formatIsoDateUk(guide.updatedAt)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-obsidian group-hover:text-brand transition-colors">
                      {guide.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-white text-obsidian transition-colors group-hover:border-teal group-hover:bg-mint/60">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
