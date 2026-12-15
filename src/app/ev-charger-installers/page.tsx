import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import { getCitiesWithInstallerCounts } from "@/lib/data/repository";
import { buildItemListJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "EV Charger Installers by UK City",
  description:
    "Explore UK city guides and local EV charger installation directories across 25 regional hubs with local DNO details, installation considerations, and qualified local installers.",
  alternates: {
    canonical: "/ev-charger-installers",
  },
  openGraph: {
    title: "EV Charger Installers by UK City | EVInstallConnect",
    description:
      "Explore 25 UK regional EV charger installer hubs across England, Scotland, Wales, and Northern Ireland.",
    url: "/ev-charger-installers",
  },
};

export default async function LocationsIndexPage() {
  const locations = await getCitiesWithInstallerCounts();

  return (
    <div className="bg-canvas pb-20">
      <JsonLd
        data={buildItemListJsonLd(
          "UK EV Charger Installer City Hubs",
          locations.map(({ city }) => ({
            name: `${city.name} EV Charger Installers`,
            href: `/ev-charger-installers/${city.slug}`,
            description: `${city.region} (${city.dnoName})`,
          }))
        )}
      />
      <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "UK Locations", href: "/ev-charger-installers" },
            ]}
          />

          <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl lg:text-[3.5rem]">
                EV Charger Installers by UK City
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
                Explore {locations.length} regional UK hubs across England,
                Scotland, Wales, and Northern Ireland—including your local
                Distribution Network Operator (DNO) and supply guidance.
              </p>
            </div>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map(({ city, installerCount }, idx) => {
            const isMint =
              idx === 0 || idx === 4 || idx === 9 || idx === 14 || idx === 20;
            return (
              <Link
                key={city.slug}
                href={`/ev-charger-installers/${city.slug}`}
                className={`group flex flex-col justify-between rounded-[26px] p-7 transition-all duration-200 hover:-translate-y-1 ${
                  isMint
                    ? "bg-mint text-obsidian"
                    : "border border-border bg-white text-obsidian hover:border-obsidian/30 hover:shadow-[0_22px_48px_-28px_rgba(5,25,25,0.2)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isMint ? "bg-white text-obsidian" : "bg-canvas text-muted"
                      }`}
                    >
                      {city.region}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-obsidian text-aqua transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h2 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.035em] text-obsidian">
                    {city.name}
                  </h2>

                  <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-obsidian/80">
                    <Zap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    <span>{city.dnoName}</span>
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {city.postcodeAreas.slice(0, 6).map((pc) => (
                      <span
                        key={pc}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums ${
                          isMint
                            ? "bg-white/80 text-obsidian"
                            : "bg-canvas text-obsidian ring-1 ring-border"
                        }`}
                      >
                        {pc}
                      </span>
                    ))}
                    {city.postcodeAreas.length > 6 ? (
                      <span className="px-1 py-0.5 text-[11px] font-semibold text-obsidian/65 tabular-nums">
                        +{city.postcodeAreas.length - 6}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-obsidian/12 pt-4 text-xs font-bold">
                  <span className="tabular-nums">
                    {installerCount > 0
                      ? `${installerCount} local ${installerCount === 1 ? "contractor" : "contractors"}`
                      : "Onboarding local contractors"}
                  </span>
                  <span className="underline decoration-teal decoration-2 underline-offset-4">
                    Open city hub
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Sculpted Dark Callout for Other UK Towns */}
        <section className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-obsidian p-7 text-white sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
              Don&rsquo;t see your UK town or postcode hub yet?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              Search the full UK directory by any postcode or submit one quote
              enquiry and we will check coverage across regional contractors.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/installers" variant="outline" size="md">
              Search directory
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
