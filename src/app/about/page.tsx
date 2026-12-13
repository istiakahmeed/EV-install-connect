import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { TrustAndInstallerSplit } from "@/components/home/TrustAndInstallerSplit";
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
    <div className="bg-canvas">
      <div className="border-b border-border bg-white pb-14 pt-8 sm:pb-18 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />

          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl lg:text-[3.5rem]">
              Independent UK EV charger verification, built without pay-to-win.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              EVInstallConnect organises UK electrical contractors by postcode
              coverage, charger hardware expertise, and four separate,
              transparent audit checks—never hiding paid ads behind fake badges.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-[24px] bg-canvas p-6 ring-1 ring-border">
              <h2 className="text-lg font-bold text-obsidian">
                UK standards first
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Built around BS 7671 Section 722, regional UK DNOs, and official
                OZEV residential &amp; workplace schemes.
              </p>
            </div>
            <div className="rounded-[24px] bg-blush p-6 text-obsidian">
              <h2 className="text-lg font-bold text-obsidian">
                Editorial accuracy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-obsidian/80">
                Guides cite GOV.UK, IET, ENA, NICEIC, and NAPIT—never inventing
                grants, reviews, or company claims.
              </p>
            </div>
            <div className="rounded-[24px] bg-obsidian p-6 text-white">
              <h2 className="text-lg font-bold text-aqua">
                Strict ad separation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Sponsored placements are visibly labelled &ldquo;Sponsored&rdquo;
                and never grant independent verification status.
              </p>
            </div>
          </div>
        </div>
      </div>

      <TrustAndInstallerSplit />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-border bg-white p-7 sm:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-obsidian">
              Compare local UK installers or list your business
            </h2>
            <p className="mt-1 text-sm text-muted">
              Search by postcode or apply for an independently verified profile.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/installers" variant="primary" size="md">
              Browse directory
            </ButtonLink>
            <ButtonLink href="/for-installers" variant="outline" size="md">
              For installers
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
