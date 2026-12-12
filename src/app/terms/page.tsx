import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the EVInstallConnect directory, educational guides, and quote request service.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Terms of Use", href: "/terms" },
        ]}
      />

      <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
        Terms of Use
      </h1>
      <p className="mt-2 text-xs text-muted">Last updated: November 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/85 sm:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            1. Platform role
          </h2>
          <p>
            EVInstallConnect is an independent information directory and
            quote-introduction platform. We do not carry out electrical
            installations, supply charging hardware, or act as a party to any
            contract between you and an installation company.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            2. Verification and accuracy
          </h2>
          <p>
            Where a listing displays an independent verification check, we
            record the date that public company or electrical scheme registers
            were checked. Because scheme memberships and insurance policies can
            change over time, customers should always confirm current
            credentials, insurance, and written warranty terms directly with
            their chosen installer before work begins.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-forest">
            3. Educational content
          </h2>
          <p>
            Our guides provide general UK-focused information and do not
            constitute legal, planning, or electrical engineering advice. Always
            verify current government grant eligibility on GOV.UK and rely on an
            on-site electrical survey by a qualified contractor.
          </p>
        </section>
      </div>
    </div>
  );
}
