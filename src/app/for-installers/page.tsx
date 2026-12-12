import type { Metadata } from "next";
import { CheckCircle2, ShieldCheck, Building2, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { BusinessRegistrationForm } from "@/components/forms/BusinessRegistrationForm";
import { BusinessClaimForm } from "@/components/forms/BusinessClaimForm";

export const metadata: Metadata = {
  title: "For EV Charger Installers | List Your UK Business",
  description:
    "List your UK EV charger installation business on EVInstallConnect. Claim your profile, verify electrical certifications, and receive postcode-matched enquiries.",
  alternates: {
    canonical: "/for-installers",
  },
};

export default async function ForInstallersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const claimSlug = Array.isArray(sp.claim) ? sp.claim[0] : sp.claim;

  const benefits = [
    {
      icon: Building2,
      title: "Free directory profile",
      description:
        "Publish your postcode coverage, residential and commercial services, and supported charger brands at no cost.",
    },
    {
      icon: ShieldCheck,
      title: "Independent credential display",
      description:
        "Stand out by having your NICEIC, NAPIT, ECA, SELECT, or OZEV status independently checked and dated.",
    },
    {
      icon: CheckCircle2,
      title: "Structured, postcode-matched enquiries",
      description:
        "Receive enquiries containing property type, parking setup, charger preference, and timeframe—not vague one-line messages.",
    },
    {
      icon: Sparkles,
      title: "Optional sponsored visibility",
      description:
        "When commercial sponsorship launches, featured placements will be clearly labelled and priced transparently without compromising verification integrity.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "For installers", href: "/for-installers" },
        ]}
      />

      <header className="max-w-3xl border-b border-border pb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          Grow your UK EV charger installation business
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">
          EVInstallConnect connects qualified electrical contractors with
          homeowners, landlords, and businesses actively comparing local EV
          charger installers.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="#register" variant="primary" size="md">
            List your business
          </ButtonLink>
          <ButtonLink href="#claim" variant="outline" size="md">
            Claim an existing profile
          </ButtonLink>
        </div>
      </header>

      {/* Benefits */}
      <section className="py-12">
        <h2 className="text-2xl font-semibold tracking-tight text-forest">
          How the platform supports installers
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="rounded-lg border border-border bg-white p-5"
              >
                <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold text-forest">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing transparency */}
      <section className="border-t border-border py-12">
        <h2 className="text-2xl font-semibold tracking-tight text-forest">
          Listing tiers &amp; pricing approach
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-white p-6">
            <h3 className="text-base font-semibold text-forest">
              Free standard listing
            </h3>
            <p className="mt-1 text-sm font-medium text-brand">£0</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Full company profile, postcode coverage, supported brands,
              independent credential verification, and inclusion in directory
              search.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white p-6">
            <h3 className="text-base font-semibold text-forest">
              Qualified lead matching
            </h3>
            <p className="mt-1 text-sm font-medium text-muted">
              Pricing published prior to launch
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Opt-in access to structured homeowner and commercial quote
              requests matched strictly to your chosen postcodes and services.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white p-6">
            <h3 className="text-base font-semibold text-forest">
              Featured placement
            </h3>
            <p className="mt-1 text-sm font-medium text-muted">
              Optional &middot; Clearly labelled &ldquo;Sponsored&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Additional regional visibility for verified businesses. Paid
              placement never overrides verification standards.
            </p>
          </div>
        </div>
      </section>

      {/* Registration form */}
      <section id="register" className="scroll-mt-24 border-t border-border py-12">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-forest">
            Register your installation business
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Submit your company details below. We verify active UK registration
            and competent person scheme records before publishing verification
            badges.
          </p>
          <div className="mt-6">
            <BusinessRegistrationForm />
          </div>
        </div>
      </section>

      {/* Claim form */}
      <section id="claim" className="scroll-mt-24 border-t border-border py-12">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-forest">
            Claim an existing business profile
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            If your company is already listed on EVInstallConnect, request
            ownership verification to update coverage, supported brands, and
            contact details.
          </p>
          <div className="mt-6">
            <BusinessClaimForm defaultSlug={claimSlug ?? ""} />
          </div>
        </div>
      </section>
    </div>
  );
}
