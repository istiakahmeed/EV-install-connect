import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getAllGuides, getGuideBySlug } from "@/lib/data/repository";
import { buildArticleJsonLd } from "@/lib/seo/jsonld";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

interface GuideDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const guides = await getAllGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: GuideDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) {
    return { title: "Guide not found" };
  }

  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.excerpt,
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
    },
  };
}

export default async function GuideDetailPage({ params }: GuideDetailProps) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const allGuides = await getAllGuides();
  const relatedGuides = allGuides
    .filter((g) => g.slug !== guide.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={buildArticleJsonLd(guide)} />

      <article className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: guide.title, href: `/guides/${guide.slug}` },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <header className="border-b border-border pb-6">
              <p className="text-sm font-medium text-brand">{guide.category}</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-forest sm:text-4xl sm:leading-tight">
                {guide.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted tabular-nums">
                <span>
                  By <strong className="font-medium text-ink">{guide.authorName}</strong>
                </span>
                <span>Published {formatIsoDateUk(guide.publishedAt)}</span>
                <span>Updated {formatIsoDateUk(guide.updatedAt)}</span>
                <span>{guide.readingTimeMinutes} min read</span>
              </div>
            </header>

            {/* Concise AEO summary */}
            <section
              aria-label="Key takeaway"
              className="mt-6 rounded-xl border border-border border-l-4 border-l-teal bg-blush/55 p-5"
            >
              <h2 className="text-sm font-semibold text-forest">Quick answer</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink sm:text-base">
                {guide.directAnswer}
              </p>
            </section>

            {/* Article body */}
            <div className="mt-8 space-y-8">
              {guide.sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-3.5">
                  <h2 className="text-xl font-semibold tracking-tight text-forest sm:text-2xl">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="max-w-prose text-base leading-relaxed text-ink/85"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-ink/85">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}

              {guide.comparisonTable ? (
                <section className="space-y-3">
                  <h2 className="text-xl font-semibold text-forest">
                    {guide.comparisonTable.caption}
                  </h2>
                  <div className="overflow-x-auto rounded-lg border border-border bg-white">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border bg-tint">
                          {guide.comparisonTable.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-3 font-semibold text-forest"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {guide.comparisonTable.rows.map((row, idx) => (
                          <tr key={idx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className="px-4 py-3 text-ink/85 tabular-nums"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ) : null}
            </div>

            {/* Official sources */}
            <section className="mt-10 rounded-lg border border-border bg-white p-6">
              <h2 className="text-base font-semibold text-forest">
                Sources &amp; official UK references
              </h2>
              <p className="mt-1 text-xs text-muted">
                Regulations and grant criteria can change. Always confirm
                current eligibility on official GOV.UK pages or with your
                installer.
              </p>
              <ul className="mt-4 space-y-2.5">
                {guide.sources.map((source) => (
                  <li key={source.url} className="text-sm">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-brand hover:text-forest transition-colors"
                    >
                      <span>{source.title}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="ml-2 text-xs text-muted">
                      ({source.organization})
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-border bg-white p-6 lg:sticky lg:top-24">
              <h2 className="text-base font-semibold text-forest">
                In this guide
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {guide.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-muted hover:text-forest transition-colors"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border pt-6">
                <h3 className="text-sm font-semibold text-forest">
                  Compare UK EV charger installers
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Search local installation companies by postcode and check
                  their electrical scheme credentials.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <ButtonLink href="/request-a-quote" variant="primary" size="sm" className="w-full">
                    Request a quote
                  </ButtonLink>
                  <ButtonLink href="/installers" variant="outline" size="sm" className="w-full">
                    Browse directory
                  </ButtonLink>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related guides */}
        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xl font-semibold text-forest">More UK guides</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                href={`/guides/${rel.slug}`}
                className="rounded-lg border border-border bg-white p-5 hover:border-forest/45 transition-colors"
              >
                <p className="text-xs font-medium text-brand">{rel.category}</p>
                <h3 className="mt-2 text-base font-semibold text-forest">
                  {rel.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
