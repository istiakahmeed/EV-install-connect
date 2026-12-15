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
            Last updated: December 2026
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
              EVInstallConnect ({siteConfig.domain}) operates an independent
              UK-focused EV charger installer directory and quote-matching
              service. We act as the data controller for enquiries submitted
              through this website and process personal data in accordance with
              the UK General Data Protection Regulation (UK GDPR), the Data
              Protection Act 2018, and the Privacy and Electronic Communications
              Regulations (PECR). For data protection enquiries, contact{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-bold text-obsidian underline decoration-teal underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              2. Information we collect
            </h2>
            <p>
              When you submit a quote request, we collect your name, email
              address, UK telephone number, UK postcode, property and parking
              details, charger preferences, project notes, and explicit consent
              timestamp. When an installation business registers or claims a
              profile, we collect business contact details and electrical scheme
              registration information. When you use our contact form, we log
              your name, email address, enquiry topic, and message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              3. Lawful basis and lead sharing
            </h2>
            <p>
              We process quote enquiries on the basis of your explicit consent
              (UK GDPR Article 6(1)(a)) and to take steps at your request before
              entering into a service arrangement (Article 6(1)(b)). We only
              share your quote enquiry with up to three matched UK EV charger
              installers covering your postcode where you have explicitly
              requested quotes and acknowledged this disclosure. Every match is
              logged for auditability. We never sell your personal details to
              call centres or unrelated data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              4. Infrastructure processors and cookies
            </h2>
            <p>
              We use trusted infrastructure providers to host the platform,
              prevent automated form abuse, and deliver transactional emails,
              including Cloudflare (edge hosting, D1 database, Turnstile
              anti-bot protection, and Cloudflare Email Service for
              transactional email delivery). Public visitors are not tracked
              with third-party advertising or cross-site analytics cookies; only
              strictly necessary security session cookies are set for authorised
              site administrators.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              5. Data retention
            </h2>
            <p>
              Quote requests and consent audit logs are retained for up to 24
              months so we can handle follow-up queries and demonstrate UK GDPR
              compliance, after which they are deleted or anonymised. General
              contact enquiries are retained for up to 12 months following
              resolution. Business listing records remain published while active
              or until a verified owner requests removal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-obsidian">
              6. Your UK GDPR rights &amp; complaints
            </h2>
            <p>
              Under UK GDPR, you have the right to access, rectify, or erase
              your personal data, restrict or object to processing, request data
              portability, and withdraw consent at any time. Email{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="font-bold text-obsidian underline decoration-teal underline-offset-4"
              >
                {siteConfig.contactEmail}
              </a>{" "}
              to exercise any of these rights — we respond within one calendar
              month. You also have the right to lodge a complaint with the UK
              Information Commissioner&rsquo;s Office (ICO) at{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-obsidian underline decoration-teal underline-offset-4"
              >
                ico.org.uk
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
