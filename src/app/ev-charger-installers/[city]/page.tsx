import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, Zap } from "lucide-react";
import {
  getAllCities,
  getCityBySlug,
  getInstallersForCity,
  isCityIndexable,
} from "@/lib/data/repository";
import { buildFaqJsonLd } from "@/lib/seo/jsonld";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CityInstallersList } from "@/components/directory/CityInstallersList";
import { HomeFaq } from "@/components/home/HomeFaq";
import { ButtonLink } from "@/components/ui/Button";

interface CityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  const cities = await getAllCities();
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) {
    return { title: "Location not found" };
  }

  const indexable = await isCityIndexable(city);

  return {
    title: city.metaTitle,
    description: city.metaDescription,
    alternates: {
      canonical: `/ev-charger-installers/${city.slug}`,
    },
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function CityLandingPage({ params }: CityPageProps) {
  const { city: slug } = await params;
  const city = await getCityBySlug(slug);
  if (!city) {
    notFound();
  }

  const [installers, allCities] = await Promise.all([
    getInstallersForCity(city.slug),
    getAllCities(),
  ]);

  const nearbyCities = allCities.filter((c) =>
    city.nearbyCitySlugs.includes(c.slug)
  );

  return (
    <>
      {city.faqs.length > 0 ? (
        <JsonLd data={buildFaqJsonLd(city.faqs)} />
      ) : null}

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "UK Locations", href: "/ev-charger-installers" },
            { name: city.name, href: `/ev-charger-installers/${city.slug}` },
          ]}
        />

        <header className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
              {city.h1}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/85">
              {city.intro}
            </p>
            <p className="mt-3 text-xs text-muted tabular-nums">
              Region: {city.region} ({city.country}) &middot; Last reviewed{" "}
              {formatIsoDateUk(city.lastReviewedAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <ButtonLink
              href={`/request-a-quote?city=${city.slug}`}
              variant="primary"
              size="md"
            >
              Get {city.name} quotes
            </ButtonLink>
          </div>
        </header>

        {/* Local installer listings + filters */}
        <section className="py-10" aria-labelledby="city-installers-heading">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="city-installers-heading"
              className="text-2xl font-semibold tracking-tight text-forest"
            >
              Installers covering {city.name}
            </h2>
            <p className="text-sm text-muted tabular-nums">
              {installers.length} demonstration{" "}
              {installers.length === 1 ? "listing" : "listings"} in directory
            </p>
          </div>

          <CityInstallersList cityName={city.name} installers={installers} />
        </section>

        {/* Coverage & DNO context */}
        <section className="grid gap-6 border-t border-border py-10 lg:grid-cols-12">
          <div className="rounded-lg border border-border bg-white p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-forest">
              <Zap className="h-5 w-5 text-brand" aria-hidden="true" />
              <h2 className="text-lg font-semibold">
                {city.name} network &amp; postcode coverage
              </h2>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-muted">
                  Regional DNO operator
                </dt>
                <dd className="mt-0.5 font-semibold text-forest">
                  {city.dnoName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">DNO notes</dt>
                <dd className="mt-0.5 leading-relaxed text-ink/85">
                  {city.dnoNote}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">
                  Postcode areas covered
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {city.postcodeAreas.map((pc) => (
                    <span
                      key={pc}
                      className="rounded border border-border bg-canvas px-2 py-0.5 text-xs font-medium text-forest tabular-nums"
                    >
                      {pc}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-lg border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-forest">
                Local installation considerations in {city.name}
              </h2>
              <ul className="mt-4 space-y-3">
                {city.localConsiderations.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-forest">
                Customer guidance before booking
              </h2>
              <ul className="mt-4 space-y-2.5">
                {city.customerGuidance.map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related nearby locations */}
        {nearbyCities.length > 0 ? (
          <section className="border-t border-border py-10">
            <h2 className="text-xl font-semibold text-forest">
              Related UK locations
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {nearbyCities.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/ev-charger-installers/${nearby.slug}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-white p-4 hover:border-forest/45 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-forest">{nearby.name}</p>
                    <p className="text-xs text-muted">{nearby.region}</p>
                  </div>
                  <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {city.faqs.length > 0 ? (
        <HomeFaq
          title={`${city.name} EV charger FAQs`}
          description={`Common questions about domestic and commercial EV charger installations in ${city.name}.`}
          faqs={city.faqs}
        />
      ) : null}
    </>
  );
}
