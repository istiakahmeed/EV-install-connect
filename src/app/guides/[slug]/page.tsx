import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { getAllGuides, getGuideBySlug } from "@/lib/data/repository";
import { buildArticleJsonLd } from "@/lib/seo/jsonld";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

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

      <article className="bg-canvas pb-20">
        {/* Clean Editorial Article Header */}
        <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Guides", href: "/guides" },
                { name: guide.title, href: `/guides/${guide.slug}` },
              ]}
            />

            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-bold text-obsidian">
                {guide.category}
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-[1.06] tracking-[-0.04em] text-obsidian sm:text-5xl">
                {guide.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted tabular-nums">
                <span>
                  By{" "}
                  <strong className="font-bold text-obsidian">
                    {guide.authorName}
                  </strong>
                </span>
                <span>Updated {formatIsoDateUk(guide.updatedAt)}</span>
                <span>{guide.readingTimeMinutes} min read</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Warm #FFEDF3 Blush Quick Answer Card */}
              <section
                aria-label="Key takeaway"
                className="rounded-[24px] bg-blush p-6 text-obsidian sm:p-7"
              >
                <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-obsidian/70">
                  Quick answer
                </h2>
                <p className="mt-2 text-base font-medium leading-relaxed text-obsidian">
                  {guide.directAnswer}
                </p>
              </section>

              {/* Article Body */}
              <div className="mt-8 space-y-8 rounded-[26px] border border-border bg-white p-7 sm:p-10">
                {guide.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24 space-y-3.5"
                  >
                    <h2 className="text-xl font-bold tracking-tight text-obsidian sm:text-2xl">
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
                  <section className="space-y-3 pt-2">
                    <h2 className="text-xl font-bold text-obsidian">
                      {guide.comparisonTable.caption}
                    </h2>
                    <div className="overflow-x-auto rounded-2xl border border-border bg-canvas">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-border bg-mint/55">
                            {guide.comparisonTable.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="px-4 py-3 font-bold text-obsidian"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border bg-white">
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

              {/* Official Sources */}
              <section className="mt-6 rounded-[24px] border border-border bg-white p-6 sm:p-8">
                <h2 className="text-base font-bold text-obsidian">
                  Official UK sources &amp; standards
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Grant rules and wiring standards update periodically—confirm
                  latest eligibility on GOV.UK.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {guide.sources.map((source) => (
                    <li key={source.url} className="text-sm">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-obsidian underline decoration-teal underline-offset-4 hover:text-brand"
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

            {/* Right Sticky Sidebar: Contents + Mint Quote Card */}
            <aside className="space-y-5 lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-24">
                <div className="rounded-[24px] border border-border bg-white p-6">
                  <h2 className="text-sm font-bold text-obsidian">
                    In this guide
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs font-medium sm:text-sm">
                    {guide.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-muted transition-colors hover:text-obsidian"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[26px] bg-mint p-6 text-obsidian">
                  <h3 className="text-lg font-bold text-obsidian">
                    Compare local UK installers
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-obsidian/80">
                    Match your postcode with up to 3 vetted contractors—free and
                    without obligation.
                  </p>
                  <div className="mt-5 flex flex-col gap-2">
                    <Link
                      href="/request-a-quote"
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-obsidian px-5 text-xs font-bold text-white transition-colors hover:bg-forest"
                    >
                      <span>Request free quotes</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-aqua"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/installers"
                      className="inline-flex h-10 items-center justify-center rounded-full bg-white/85 px-4 text-xs font-bold text-obsidian transition-colors hover:bg-white"
                    >
                      Browse directory
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Guides */}
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian">
              More UK guides
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/guides/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-[24px] border border-border bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-obsidian/30"
                >
                  <div>
                    <p className="text-xs font-bold text-brand">
                      {rel.category}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-obsidian group-hover:text-brand">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-obsidian">
                    Read guide
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
