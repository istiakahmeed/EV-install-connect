import type { Metadata } from "next";
import { Check, Lock, ShieldCheck } from "lucide-react";
import { getInstallerBySlug } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  const hasParams = Boolean(
    sp.installer || sp.installationType || sp.postcode || sp.brand || sp.notes
  );

  return {
    title: "Request EV Charger Installation Quotes",
    description:
      "Compare installation quotes from qualified UK EV charger installers covering your postcode. Free, no-obligation enquiries for homes, landlords, and businesses.",
    alternates: {
      canonical: "/request-a-quote",
    },
    robots: hasParams
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const installerParam = Array.isArray(sp.installer)
    ? sp.installer[0]
    : sp.installer;
  const installationTypeParam = Array.isArray(sp.installationType)
    ? sp.installationType[0]
    : sp.installationType;
  const postcodeParam = Array.isArray(sp.postcode)
    ? sp.postcode[0]
    : sp.postcode;
  const brandParam = Array.isArray(sp.brand) ? sp.brand[0] : sp.brand;
  const notesParam = Array.isArray(sp.notes) ? sp.notes[0] : sp.notes;

  const preferredInstaller = installerParam
    ? await getInstallerBySlug(installerParam)
    : null;

  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Request a quote", href: "/request-a-quote" },
            ]}
          />

          <header className="max-w-3xl">
            <h1 className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl">
              Request local EV charger quotes
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              Share your UK postcode, parking setup, and preferred charger—we
              match your enquiry with up to 3 relevant local contractors.
            </p>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <QuoteRequestForm
              preferredInstallerSlug={preferredInstaller?.slug}
              preferredInstallerName={preferredInstaller?.name}
              initialInstallationType={installationTypeParam}
              initialPostcode={postcodeParam}
              initialBrand={brandParam}
              initialNotes={notesParam}
            />
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            {/* Mint Trust Card */}
            <div className="rounded-[26px] bg-mint p-7 text-obsidian">
              <h2 className="text-lg font-bold text-obsidian">
                What happens after you submit
              </h2>
              <ul className="mt-4 space-y-3.5 text-xs leading-relaxed text-obsidian/85 sm:text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>
                    Matched strictly to installers covering your UK postcode and
                    property type.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>
                    Capped at up to 3 local contractors—never broadcast to call
                    centres.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>
                    100% free, no obligation, and your details are never sold to
                    data brokers.
                  </span>
                </li>
              </ul>
            </div>

            {/* Blush Photo Tip Card */}
            <div className="rounded-[24px] bg-blush p-6 text-xs leading-relaxed text-obsidian">
              <p className="text-sm font-bold text-obsidian">
                Helpful tip for faster quotes
              </p>
              <p className="mt-1.5 text-obsidian/80">
                Keep quick photos of your electricity meter, main fuse cutout,
                consumer unit, and driveway wall handy—installers use them to
                confirm DNO notification and cable runs quickly.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
