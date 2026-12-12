import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllInstallers,
  getInstallerBySlug,
  getRelatedInstallers,
} from "@/lib/data/repository";
import { buildLocalBusinessJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { BusinessHeader } from "@/components/installer/BusinessHeader";
import {
  CertificationsSection,
  ContactPanel,
  ServiceAreasSection,
  ServicesList,
} from "@/components/installer/InstallerSections";
import { InstallerCard } from "@/components/directory/InstallerCard";

interface InstallerProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const installers = await getAllInstallers();
  return installers.map((installer) => ({ slug: installer.slug }));
}

export async function generateMetadata({
  params,
}: InstallerProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const installer = await getInstallerBySlug(slug);
  if (!installer) {
    return { title: "Installer not found" };
  }

  return {
    title: `${installer.name} | EV Charger Installer in ${installer.cityName}`,
    description: installer.shortDescription,
    alternates: {
      canonical: `/installers/${installer.slug}`,
    },
    robots: installer.isDemoRecord
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function InstallerProfilePage({
  params,
}: InstallerProfilePageProps) {
  const { slug } = await params;
  const installer = await getInstallerBySlug(slug);
  if (!installer) {
    notFound();
  }

  const related = await getRelatedInstallers(installer, 3);

  return (
    <>
      <JsonLd data={buildLocalBusinessJsonLd(installer)} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Installers", href: "/installers" },
            {
              name: installer.cityName,
              href: `/ev-charger-installers/${installer.citySlug}`,
            },
            { name: installer.name, href: `/installers/${installer.slug}` },
          ]}
        />

        <BusinessHeader installer={installer} />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-lg border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-forest">
                About this installer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
                {installer.description}
              </p>
            </section>

            <ServicesList installer={installer} />
            <CertificationsSection installer={installer} />
            <ServiceAreasSection installer={installer} />

            <section className="rounded-lg border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-forest">
                Customer reviews
              </h2>
              {installer.reviews.length === 0 ? (
                <p className="mt-2 text-sm text-muted">
                  No independently sourced customer reviews are published for
                  this listing yet. EVInstallConnect never displays fabricated
                  ratings or unverified testimonials.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {installer.reviews.map((review) => (
                    <li
                      key={review.id}
                      className="rounded-md border border-border bg-canvas p-4"
                    >
                      <div className="flex items-center justify-between text-xs text-muted">
                        <span className="font-medium text-forest">
                          {review.authorName}
                        </span>
                        <span>
                          {review.rating} / 5 &middot; {review.source}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ink/85">
                        {review.comment}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <ContactPanel installer={installer} />
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-xl font-semibold text-forest">
              Other installers near {installer.cityName}
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <InstallerCard key={item.id} installer={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
