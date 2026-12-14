import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Building2, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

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
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />

          <header className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl">
              Contact EVInstallConnect
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Choose the direct channel below for general directory questions,
              contractor onboarding, or editorial updates.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-[26px] border border-border bg-white p-7">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-canvas text-obsidian ring-1 ring-border">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-obsidian">
                General &amp; privacy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Questions about the UK directory, verification checks, or UK
                GDPR data requests.
              </p>
            </div>
            <p className="mt-6 border-t border-border pt-4 text-sm font-bold text-obsidian">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="underline decoration-teal decoration-2 underline-offset-4 hover:text-brand"
              >
                {siteConfig.contactEmail}
              </a>
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-[26px] bg-mint p-7 text-obsidian">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-obsidian text-aqua">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-obsidian">
                UK electrical contractors
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-obsidian/80">
                Register a free installation business profile or verify
                ownership of an existing listing.
              </p>
            </div>
            <div className="mt-6 border-t border-obsidian/15 pt-4">
              <Link
                href="/for-installers#register"
                className="inline-flex items-center gap-1.5 rounded-full bg-obsidian px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-forest"
              >
                <span>Contractor onboarding</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-aqua" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[26px] bg-blush p-7 text-obsidian">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-obsidian">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-bold text-obsidian">
                Editorial &amp; accuracy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-obsidian/80">
                Spot an updated OZEV grant rule or DNO policy in our guides? Let
                our editorial team know.
              </p>
            </div>
            <p className="mt-6 border-t border-obsidian/15 pt-4 text-sm font-bold text-obsidian">
              <a
                href={`mailto:${siteConfig.editorialEmail}`}
                className="underline decoration-obsidian/45 decoration-2 underline-offset-4 hover:decoration-obsidian"
              >
                {siteConfig.editorialEmail}
              </a>
            </p>
          </div>
        </div>

        <section
          aria-labelledby="contact-form-heading"
          className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <h2
              id="contact-form-heading"
              className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl"
            >
              Send us a direct message
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              Use this form for UK GDPR data requests, verification enquiries,
              editorial corrections, or partnership questions. Every submission
              receives a tracked reference ID.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </section>
      </div>
    </div>
  );
}
