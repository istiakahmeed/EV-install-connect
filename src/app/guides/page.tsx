import type { Metadata } from "next";
import { getAllGuides } from "@/lib/data/repository";
import { buildItemListJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { GuidesCatalog } from "@/components/guides/GuidesCatalog";
import { ButtonLink } from "@/components/ui/Button";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "UK EV Charger Installation Guides, Costs, Tariffs & Standards",
  description:
    "Factually sourced UK EV charger guides covering 2026 installation costs, Ohme vs Hypervolt vs zappi comparisons, smart tariffs, DNO notifications, OZEV grants, solar diversion, and workplace charging.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "UK EV Charger Installation Guides & Standards | EVInstallConnect",
    description:
      "Plain-English UK briefings on EV installation costs, charger comparisons, smart tariffs, DNO rules, OZEV grants, and BS 7671 standards.",
    url: "/guides",
  },
};

export default async function GuidesIndexPage() {
  const guides = await getAllGuides();

  return (
    <div className="bg-canvas pb-20">
      <JsonLd
        data={buildItemListJsonLd(
          "UK EV Charger Installation Guides",
          guides.map((g) => ({
            name: g.title,
            href: `/guides/${g.slug}`,
            description: g.directAnswer,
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
              {guides.length} plain-English, officially sourced UK briefings on
              installation costs, charger comparisons, smart EV tariffs, DNO
              rules, OZEV grants, solar diversion, and BS 7671 standards.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-10 sm:px-6 lg:px-8">
        <GuidesCatalog guides={guides} />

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
