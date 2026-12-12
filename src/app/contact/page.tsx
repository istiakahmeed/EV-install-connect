import type { Metadata } from "next";
import { Mail, Building2, BookOpen } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact EVInstallConnect",
  description:
    "Contact the EVInstallConnect team for general enquiries, installer listing support, or editorial corrections.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      <header className="max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          Contact EVInstallConnect
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Choose the most direct route below depending on whether you are
          requesting an installation quote, managing a business listing, or
          reporting a factual correction.
        </p>
      </header>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-lg border border-border bg-white p-6">
          <div>
            <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold text-forest">
              General &amp; listing support
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Questions about the directory, verification checks, or data
              privacy requests.
            </p>
          </div>
          <p className="mt-5 text-sm font-medium text-forest">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-brand underline underline-offset-2 hover:text-forest"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-border bg-white p-6">
          <div>
            <Building2 className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold text-forest">
              Installation companies
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Register a new UK business profile or submit an ownership claim to
              update your details.
            </p>
          </div>
          <div className="mt-5">
            <ButtonLink href="/for-installers#register" variant="outline" size="sm">
              Go to installer onboarding
            </ButtonLink>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-border bg-white p-6">
          <div>
            <BookOpen className="h-5 w-5 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold text-forest">
              Editorial &amp; accuracy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Spot an outdated UK grant rule or technical error in our guides?
              Let our editorial team know.
            </p>
          </div>
          <p className="mt-5 text-sm font-medium text-forest">
            <a
              href={`mailto:${siteConfig.editorialEmail}`}
              className="text-brand underline underline-offset-2 hover:text-forest"
            >
              {siteConfig.editorialEmail}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
