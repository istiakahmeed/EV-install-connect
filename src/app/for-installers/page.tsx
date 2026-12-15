import type { Metadata } from "next";
import { Building2, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { BusinessRegistrationForm } from "@/components/forms/BusinessRegistrationForm";
import { BusinessClaimForm } from "@/components/forms/BusinessClaimForm";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const hasClaim = Boolean(sp.claim);

  return {
    title: "For EV Charger Installers | List Your UK Business",
    description:
      "List your UK EV charger installation business on EVInstallConnect. Claim your profile, verify electrical certifications, and receive postcode-matched enquiries.",
    alternates: {
      canonical: "/for-installers",
    },
    robots: hasClaim
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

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
        "Publish your postcode coverage, domestic and commercial services, and supported charger brands at no cost.",
    },
    {
      icon: ShieldCheck,
      title: "Independent scheme checks",
      description:
        "Stand out with dated NICEIC, NAPIT, ECA, SELECT, or OZEV verification badges.",
    },
    {
      icon: CheckCircle2,
      title: "Postcode-matched leads",
      description:
        "Receive structured enquiries containing property type, parking setup, and charger preferences.",
    },
    {
      icon: Sparkles,
      title: "No pay-to-win distortion",
      description:
        "Optional sponsored visibility is always clearly labelled and never overrides verification records.",
    },
  ];

  return (
    <div className="bg-canvas pb-20">
      {/* Bold Dark Obsidian Contractor Hero Stage */}
      <div className="bg-obsidian pb-16 pt-8 text-white sm:pb-20 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="[&_a]:text-white/70 [&_a:hover]:text-white [&_span]:text-aqua">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "For installers", href: "/for-installers" },
              ]}
            />
          </div>

          <header className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex rounded-full bg-aqua/15 px-3 py-1 text-xs font-bold text-aqua">
                UK Electrical Contractors
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
                Grow your UK EV charger installation business.
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-base leading-relaxed text-white/75">
                Connect with homeowners, landlords, and workplaces actively
                comparing vetted installers in your postcodes.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <ButtonLink href="#register" variant="secondary" size="md">
                  List your business
                </ButtonLink>
                <a
                  href="#claim"
                  className="inline-flex h-11 items-center rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  Claim profile
                </a>
              </div>
            </div>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        {/* 4 Sculpted Benefit Cards */}
        <section>
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
            Built for qualified UK electricians
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-[24px] border border-border bg-white p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint text-obsidian">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-obsidian">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Swiss-Poster Pricing Tiers (Mint / White / Blush) */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
            Transparent listing tiers
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-[26px] bg-mint p-7 text-obsidian">
              <div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-obsidian">
                  Standard
                </span>
                <p className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold text-obsidian">
                  £0
                </p>
                <h3 className="mt-2 text-lg font-bold text-obsidian">
                  Free directory profile
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-obsidian/80">
                  Full company profile, postcode coverage, supported charger
                  brands, and independent scheme verification badges.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] border border-border bg-white p-7 text-obsidian">
              <div>
                <span className="rounded-full bg-canvas px-3 py-1 text-xs font-bold text-obsidian ring-1 ring-border">
                  Lead matching
                </span>
                <p className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-obsidian">
                  Opt-in per area
                </p>
                <h3 className="mt-2 text-lg font-bold text-obsidian">
                  Postcode-matched quotes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Structured domestic and commercial enquiries matched strictly
                  to your postcodes and services.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] bg-blush p-7 text-obsidian">
              <div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-obsidian">
                  Optional
                </span>
                <p className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold text-obsidian">
                  Clearly labelled
                </p>
                <h3 className="mt-2 text-lg font-bold text-obsidian">
                  Sponsored visibility
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-obsidian/80">
                  Regional visibility for verified firms—visibly tagged
                  &ldquo;Sponsored&rdquo; and never conferring verification
                  badges.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Registration & Claim Forms Side-by-Side or Stacked Cleanly */}
        <div className="mt-16 grid gap-10 border-t border-border pt-14 lg:grid-cols-12">
          <section id="register" className="scroll-mt-24 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
              Register your installation business
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Submit your UK company and electrical scheme details to create a
              verified profile.
            </p>
            <div className="mt-6">
              <BusinessRegistrationForm />
            </div>
          </section>

          <section id="claim" className="scroll-mt-24 lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
              Claim an existing profile
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Already listed? Verify ownership to update coverage and contact
              details.
            </p>
            <div className="mt-6">
              <BusinessClaimForm defaultSlug={claimSlug ?? ""} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
