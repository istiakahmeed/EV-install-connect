import { CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { VerificationBadge } from "@/components/directory/VerificationBadge";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";
import { ButtonLink } from "@/components/ui/Button";

export function ServicesList({ installer }: { installer: InstallerRecord }) {
  const services = installer.services
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const brands = installer.chargerBrands
    .map((slug) => getBrandBySlug(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-border bg-white p-6">
        <h2 className="text-lg font-semibold text-forest">
          Installation services offered
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.slug}
              className="flex items-start gap-2.5 rounded-md border border-border bg-canvas p-3.5"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-forest">{service.name}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-border bg-white p-6">
        <h2 className="text-lg font-semibold text-forest">
          Supported EV charger brands
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {brands.map((brand) => (
            <span
              key={brand.slug}
              className="rounded-md border border-border bg-canvas px-3 py-1.5 text-sm font-medium text-forest"
            >
              {brand.name}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CertificationsSection({
  installer,
}: {
  installer: InstallerRecord;
}) {
  return (
    <section className="rounded-lg border border-border bg-white p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-forest">
          Verification &amp; certifications
        </h2>
        {installer.verification.lastVerifiedAt ? (
          <p className="text-xs text-muted tabular-nums">
            Last verified{" "}
            {formatIsoDateUk(installer.verification.lastVerifiedAt)}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <VerificationBadge verification={installer.verification} />
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <h3 className="text-sm font-semibold text-forest">
          Listed qualifications
        </h3>
        <ul className="mt-3 space-y-2.5">
          {installer.certifications.map((cert) => {
            const verified = cert.verificationState === "independently_verified";
            return (
              <li
                key={`${cert.code}-${cert.label}`}
                className="flex items-start justify-between gap-4 rounded-md border border-border bg-canvas px-4 py-3 text-sm"
              >
                <div className="flex items-start gap-2.5">
                  {verified ? (
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                  ) : (
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-medium text-forest">{cert.label}</p>
                    <p className="text-xs text-muted">{cert.issuingBody}</p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-medium text-muted">
                  {verified ? "Independently verified" : "Self-declared"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        {installer.registrationNote}
      </p>
    </section>
  );
}

export function ServiceAreasSection({
  installer,
}: {
  installer: InstallerRecord;
}) {
  return (
    <section className="rounded-lg border border-border bg-white p-6">
      <h2 className="text-lg font-semibold text-forest">
        Service areas &amp; postcode coverage
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-medium text-muted">Areas covered</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {installer.serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-medium text-muted">Postcode prefixes</h3>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {installer.postcodeAreas.map((pc) => (
              <li
                key={pc}
                className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-forest tabular-nums"
              >
                {pc}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ContactPanel({ installer }: { installer: InstallerRecord }) {
  return (
    <aside className="space-y-4">
      <div className="rounded-lg border border-border bg-white p-6">
        <h2 className="text-base font-semibold text-forest">
          Request an installation quote
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Share your postcode, property setup, and preferred charger. Your
          enquiry is checked against coverage and matched transparently.
        </p>
        <div className="mt-5 space-y-2.5">
          <ButtonLink
            href={`/request-a-quote?installer=${installer.slug}`}
            variant="primary"
            size="md"
            className="w-full"
          >
            Request quote
          </ButtonLink>
          <CompareToggleButton installer={installer} className="w-full" />
        </div>

        <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
          <div>
            <dt className="text-xs text-muted">Base location</dt>
            <dd className="font-medium text-forest">
              {installer.cityName}, {installer.region}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Customer types</dt>
            <dd className="capitalize text-ink">
              {installer.segments.join(" & ")}
            </dd>
          </div>
          {installer.openingHours ? (
            <div>
              <dt className="text-xs text-muted">Opening hours</dt>
              <dd className="text-ink">{installer.openingHours.summary}</dd>
            </div>
          ) : null}
          {installer.contact.websiteUrl ? (
            <div>
              <dt className="text-xs text-muted">Website</dt>
              <dd>
                <a
                  href={installer.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline underline-offset-2 hover:text-forest"
                >
                  Visit website
                </a>
              </dd>
            </div>
          ) : (
            <div>
              <dt className="text-xs text-muted">Direct contact details</dt>
              <dd className="text-xs text-muted">
                Demonstration listing — real verified profiles display confirmed
                business contact channels.
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="rounded-lg border border-border bg-canvas p-5">
        <h3 className="text-sm font-semibold text-forest">
          Is this your business?
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          Claim or update this profile to verify your electrical scheme
          membership and manage coverage areas.
        </p>
        <div className="mt-3.5">
          <ButtonLink
            href={`/for-installers?claim=${installer.slug}#claim`}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Claim this profile
          </ButtonLink>
        </div>
      </div>
    </aside>
  );
}
