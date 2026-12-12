import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How EVInstallConnect collects, uses, and protects personal data under UK GDPR when you browse the directory or submit an EV charger quote request.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy" },
        ]}
      />

      <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-muted">Last updated: November 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/85 sm:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            1. Who we are and scope
          </h2>
          <p>
            EVInstallConnect ({siteConfig.domain}) operates a UK-focused EV
            charger installer directory and quote-matching service. We process
            personal data in accordance with the UK General Data Protection
            Regulation (UK GDPR) and the Data Protection Act 2018.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            2. Information we collect
          </h2>
          <p>
            When you submit a quote request, we collect your name, email
            address, UK telephone number, UK postcode, property and parking
            details, charger preferences, and explicit consent timestamp. When
            an installation business registers or claims a profile, we collect
            business contact details and scheme registration information.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            3. Lawful basis and lead sharing
          </h2>
          <p>
            We only share your quote enquiry with relevant matched UK EV charger
            installers covering your postcode where you have explicitly
            requested quotes and acknowledged this disclosure. Every match is
            logged for auditability. We do not sell your personal details to
            unrelated third-party data brokers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">4. Your rights</h2>
          <p>
            Under UK GDPR, you have the right to access, correct, or erase your
            personal data, restrict or object to processing, and withdraw
            consent at any time. Contact{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-medium text-brand underline underline-offset-2"
            >
              {siteConfig.contactEmail}
            </a>{" "}
            to exercise your rights.
          </p>
        </section>
      </div>
    </div>
  );
}
