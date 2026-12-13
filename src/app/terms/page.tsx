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
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-10 pt-8 sm:pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Terms of Use", href: "/terms" },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-[-0.04em] text-obsidian sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-2 text-xs font-semibold text-muted">
            Last updated: November 2026
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-[26px] border border-border bg-white p-7 text-sm leading-relaxed text-ink/85 sm:p-10 sm:text-base">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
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
            <h2 className="text-lg font-bold text-obsidian">
              2. Verification and accuracy
            </h2>
            <p>
              Where a listing displays an independent verification check, we
              record the date that public company or electrical scheme registers
              were checked. Because scheme memberships and insurance policies
              can change over time, customers should always confirm current
              credentials, insurance, and written warranty terms directly with
              their chosen installer before work begins.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              3. Educational content
            </h2>
            <p>
              Our guides provide general UK-focused information and do not
              constitute legal, planning, or electrical engineering advice.
              Always verify current government grant eligibility on GOV.UK and
              rely on an on-site electrical survey by a qualified contractor.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
