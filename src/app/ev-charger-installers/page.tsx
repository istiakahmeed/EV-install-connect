import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getIndexableCities } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "EV Charger Installers by UK City",
  description:
    "Explore UK city guides and local EV charger installation directories with regional DNO details, installation considerations, and qualified local installers.",
  alternates: {
    canonical: "/ev-charger-installers",
  },
};

export default async function LocationsIndexPage() {
  const locations = await getIndexableCities();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "UK Locations", href: "/ev-charger-installers" },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          EV Charger Installers by UK City
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Select a city to view local installation companies, your regional
          Distribution Network Operator (DNO), and housing-specific electrical
          considerations.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map(({ city, installerCount }) => (
          <Link
            key={city.slug}
            href={`/ev-charger-installers/${city.slug}`}
            className="group flex flex-col justify-between rounded-lg border border-border bg-white p-6 transition-colors hover:border-forest/45"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-forest group-hover:text-brand transition-colors">
                  {city.name}
                </h2>
                <MapPin className="h-4 w-4 text-muted group-hover:text-brand" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-muted">
                {city.region} &middot; {city.country}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">
                DNO: <span className="font-medium text-ink">{city.dnoName}</span>
              </p>
              <p className="mt-2 text-xs text-muted tabular-nums">
                Postcodes: {city.postcodeAreas.slice(0, 6).join(", ")}
                {city.postcodeAreas.length > 6 ? " +" : ""}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs">
              <span className="font-medium text-forest tabular-nums">
                {installerCount} demo {installerCount === 1 ? "listing" : "listings"}
              </span>
              <span className="font-medium text-brand group-hover:text-forest">
                View city guide
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-12 rounded-lg border border-border bg-white p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-forest">
          Do not see your town or city listed yet?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          We only publish dedicated city pages once local coverage and guidance
          are established. You can still search the full UK directory by
          postcode or submit a quote request directly.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href="/installers" variant="outline" size="md">
            Search full directory
          </ButtonLink>
          <ButtonLink href="/request-a-quote" variant="primary" size="md">
            Request a quote
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
