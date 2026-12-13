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
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-10 pt-8 sm:pt-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Privacy Policy", href: "/privacy" },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-[-0.04em] text-obsidian sm:text-5xl">
            Privacy Policy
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
            <h2 className="text-lg font-bold text-obsidian">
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
            <h2 className="text-lg font-bold text-obsidian">
              3. Lawful basis and lead sharing
            </h2>
            <p>
              We only share your quote enquiry with relevant matched UK EV
              charger installers covering your postcode where you have
              explicitly requested quotes and acknowledged this disclosure.
              Every match is logged for auditability. We do not sell your
              personal details to unrelated third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">4. Your rights</h2>
            <p>
              Under UK GDPR, you have the right to access, correct, or erase
              your personal data, restrict or object to processing, and withdraw
              consent at any time. Contact{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-bold text-obsidian underline decoration-teal underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>{" "}
              to exercise your rights.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
