import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { VerificationExplanation } from "@/components/home/VerificationExplanation";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About EVInstallConnect",
  description:
    "How EVInstallConnect helps UK homeowners, landlords, and businesses discover qualified EV charger installation companies with transparent verification standards.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]}
        />

        <div className="max-w-3xl space-y-5">
          <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
            About EVInstallConnect
          </h1>
          <p className="text-base leading-relaxed text-ink/85 sm:text-lg">
            EVInstallConnect is an independent UK directory and quote-matching
            platform built to make choosing a qualified EV charger installation
            company clearer and more trustworthy.
          </p>
          <p className="text-base leading-relaxed text-ink/80">
            Installing an electric vehicle charge point involves sustained high
            electrical loads, earthing protection under BS 7671, Distribution
            Network Operator (DNO) notifications, and—where eligible—OZEV grant
            compliance. Yet many online lead sites hide which contractor you
            will be paired with or blur paid ads with technical credentials.
          </p>
          <p className="text-base leading-relaxed text-ink/80">
            We organise installers by UK postcode coverage, residential and
            commercial services, and supported charger brands, while clearly
            separating four distinct verification checks from any sponsored
            promotion.
          </p>
        </div>

        <div className="mt-10 grid gap-5 border-t border-border pt-10 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-white p-5">
            <h2 className="text-base font-semibold text-forest">
              United Kingdom focus
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Built specifically for UK electrical standards (BS 7671), UK
              postcodes, regional DNOs, and UK Government EV charging schemes.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white p-5">
            <h2 className="text-base font-semibold text-forest">
              Editorial integrity
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Our educational guides cite official GOV.UK, IET, ENA, NICEIC, and
              NAPIT sources and never invent grants, reviews, or company claims.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-white p-5">
            <h2 className="text-base font-semibold text-forest">
              Clear separation of ads
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              When sponsored placements are active, they are visibly labelled
              &ldquo;Sponsored&rdquo; and never confer independent certification
              badges.
            </p>
          </div>
        </div>
      </div>

      <VerificationExplanation />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-white p-6">
          <div>
            <h2 className="text-lg font-semibold text-forest">
              Explore the directory or list your business
            </h2>
            <p className="mt-1 text-sm text-muted">
              Compare local UK installers or apply for a verified company
              profile.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/installers" variant="primary" size="md">
              Find installers
            </ButtonLink>
            <ButtonLink href="/for-installers" variant="outline" size="md">
              For installers
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
