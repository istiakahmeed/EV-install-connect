import type { Metadata } from "next";
import { ShieldCheck, Lock, CheckCircle2 } from "lucide-react";
import { getInstallerBySlug } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export const metadata: Metadata = {
  title: "Request EV Charger Installation Quotes",
  description:
    "Compare installation quotes from qualified UK EV charger installers covering your postcode. Free, no-obligation enquiries for homes, landlords, and businesses.",
  alternates: {
    canonical: "/request-a-quote",
  },
};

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
  const notesParam = Array.isArray(sp.notes) ? sp.notes[0] : sp.notes;

  const preferredInstaller = installerParam
    ? await getInstallerBySlug(installerParam)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Request a quote", href: "/request-a-quote" },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
            Request EV charger installation quotes
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink/80">
            Tell us about your property, parking setup, and preferred charger.
            We match your enquiry against local UK installers covering your
            postcode.
          </p>

          <div className="mt-8">
            <QuoteRequestForm
              preferredInstallerSlug={preferredInstaller?.slug}
              preferredInstallerName={preferredInstaller?.name}
              initialInstallationType={installationTypeParam}
              initialNotes={notesParam}
            />
          </div>
        </div>

        <aside className="space-y-5 lg:col-span-5 lg:pt-20">
          <div className="rounded-lg border border-border bg-white p-6">
            <h2 className="text-base font-semibold text-forest">
              What happens after you submit
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-ink/85">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  Your postcode and installation type are matched against
                  installers covering your area.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  Enquiries are capped to relevant local installers rather than
                  broadcast to dozens of call centres.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  Every lead match is logged with your consent record and never
                  sold to unrelated third parties.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-canvas p-6 text-xs leading-relaxed text-muted">
            <p className="font-semibold text-forest">Helpful tip for faster quotes</p>
            <p className="mt-1.5">
              When installers follow up, they typically ask for photos of your
              electricity meter, main fuse cutout, consumer unit, and proposed
              charger mounting wall so they can confirm whether DNO notification
              or load management is needed.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
