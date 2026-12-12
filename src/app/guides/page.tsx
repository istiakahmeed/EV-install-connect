import type { Metadata } from "next";
import Link from "next/link";
import { getAllGuides } from "@/lib/data/repository";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "UK EV Charger Installation Guides & Standards",
  description:
    "Factually sourced UK guides on EV charger installation costs, choosing a home charger, installer qualifications, OZEV authorisation, and planning permissions.",
  alternates: {
    canonical: "/guides",
  },
};

export default async function GuidesIndexPage() {
  const guides = await getAllGuides();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Guides", href: "/guides" },
        ]}
      />

      <header className="max-w-3xl border-b border-border pb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          UK EV Charger Installation Guides
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Practical, factually sourced guides covering installation costs,
          hardware selection, UK electrical qualifications, OZEV grants, and
          regulations. Every guide cites official UK sources and shows when it
          was last updated.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col justify-between rounded-lg border border-border bg-white p-6 transition-colors hover:border-forest/45"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-muted">
                <span className="font-medium text-brand">{guide.category}</span>
                <span className="tabular-nums">
                  {guide.readingTimeMinutes} min read
                </span>
              </div>
              <h2 className="mt-3 text-xl font-semibold leading-snug text-forest">
                <Link
                  href={`/guides/${guide.slug}`}
                  className="hover:text-brand transition-colors"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">
                {guide.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs text-muted tabular-nums">
              <span>Updated {formatIsoDateUk(guide.updatedAt)}</span>
              <Link
                href={`/guides/${guide.slug}`}
                className="font-medium text-forest hover:text-brand transition-colors"
              >
                Read article
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-14 rounded-lg border border-border bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-forest">
              Ready to compare local UK installers?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Browse installers by postcode or request tailored installation
              quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/installers" variant="outline" size="md">
              Browse directory
            </ButtonLink>
            <ButtonLink href="/request-a-quote" variant="primary" size="md">
              Request a quote
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
