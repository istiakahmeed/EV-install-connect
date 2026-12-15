import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllGuides } from "@/lib/data/repository";
import { buildItemListJsonLd } from "@/lib/seo/jsonld";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "UK EV Charger Installation Guides & Standards",
  description:
    "Factually sourced UK guides on EV charger installation costs, choosing a home charger, installer qualifications, OZEV authorisation, and planning permissions.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "UK EV Charger Installation Guides & Standards | EVInstallConnect",
    description:
      "Plain-English UK briefings on EV installation costs, OZEV grants, smart chargers, and BS 7671 electrical standards.",
    url: "/guides",
  },
};

export default async function GuidesIndexPage() {
  const guides = await getAllGuides();
  const lead = guides[0];
  const rest = guides.slice(1);

  return (
    <div className="bg-canvas pb-20">
      <JsonLd
        data={buildItemListJsonLd(
          "UK EV Charger Installation Guides",
          guides.map((g) => ({
            name: g.title,
            href: `/guides/${g.slug}`,
            description: g.excerpt,
          }))
        )}
      />
      <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/guides" },
            ]}
          />

          <header className="max-w-3xl">
            <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl lg:text-[3.5rem]">
              UK EV Charger Installation Guides
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Plain-English briefings on UK installation costs, hardware
              selection, OZEV grants, and BS 7671 electrical standards.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8">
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
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((guide, idx) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className={`group flex flex-col justify-between rounded-[26px] p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                idx === 1
                  ? "bg-mint text-obsidian"
                  : "border border-border bg-white text-obsidian hover:border-obsidian/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`rounded-full px-3 py-1 font-bold ${
                      idx === 1 ? "bg-white text-obsidian" : "bg-canvas text-brand"
                    }`}
                  >
                    {guide.category}
                  </span>
                  <span className="font-semibold opacity-70 tabular-nums">
                    {guide.readingTimeMinutes} min read
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold leading-snug tracking-tight text-obsidian sm:text-2xl">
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
          ))}
        </div>

        {/* Bottom Obsidian CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-obsidian p-7 text-white sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
              Ready to compare vetted local installers?
            </h2>
            <p className="mt-1.5 text-sm text-white/75">
              Browse contractors by postcode or get up to 3 tailored quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/installers" variant="outline" size="md">
              Browse directory
            </ButtonLink>
            <ButtonLink href="/request-a-quote" variant="secondary" size="md">
              Request free quotes
            </ButtonLink>
          </div>
        </section>
      </div>
    </div>
  );
}
