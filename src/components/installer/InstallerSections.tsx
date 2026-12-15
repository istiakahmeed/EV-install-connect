import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { formatIsoDateUk } from "@/lib/utils/postcode";
import { VerificationBadge } from "@/components/directory/VerificationBadge";
import { CompareToggleButton } from "@/components/directory/CompareToggleButton";

export function ServicesList({ installer }: { installer: InstallerRecord }) {
  const services = installer.services
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const brands = installer.chargerBrands
    .map((slug) => getBrandBySlug(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div className="space-y-6">
      <section className="rounded-[24px] border border-border bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold tracking-tight text-obsidian">
          Installation services offered
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <li
              key={service.slug}
              className="flex items-start gap-3 rounded-2xl border border-border bg-canvas p-4"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-obsidian">
                  {service.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {brands.length > 0 ? (
        <section className="rounded-[24px] border border-border bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold tracking-tight text-obsidian">
            Supported EV charger brands
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/installers?brand=${brand.slug}`}
                className="rounded-full bg-mint/65 px-4 py-1.5 text-xs font-bold text-obsidian transition-colors hover:bg-mint"
              >
                {brand.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function CertificationsSection({
  installer,
}: {
  installer: InstallerRecord;
}) {
  return (
    <section className="rounded-[24px] border border-border bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold tracking-tight text-obsidian">
          Four-part verification &amp; schemes
        </h2>
        {installer.verification.lastVerifiedAt ? (
          <p className="text-xs font-semibold text-muted tabular-nums">
            Verified {formatIsoDateUk(installer.verification.lastVerifiedAt)}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <VerificationBadge verification={installer.verification} />
      </div>

      <div className="mt-6 border-t border-border pt-6">
        <h3 className="text-sm font-bold text-obsidian">
          Electrical registers &amp; authorisations
        </h3>
        {installer.certifications.length === 0 ? (
          <p className="mt-3 text-xs leading-relaxed text-muted">
            No electrical scheme registrations are recorded on this profile yet.
            Confirm current competent person scheme membership directly with the
            contractor before booking.
          </p>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {installer.certifications.map((cert) => {
              const verified = cert.verificationState === "independently_verified";
              const pending = cert.verificationState === "pending_review";
              return (
                <li
                  key={`${cert.code}-${cert.label}`}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-canvas px-4 py-3.5 text-sm"
                >
                  <div className="flex items-start gap-3">
                    {verified ? (
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                    ) : (
                      <ShieldAlert
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <p className="font-bold text-obsidian">{cert.label}</p>
                      <p className="text-xs text-muted">{cert.issuingBody}</p>
                    </div>
                  </div>
                  <span
                    className={
                      verified
                        ? "rounded-full bg-mint px-3 py-1 text-xs font-bold text-obsidian"
                        : "rounded-full bg-blush px-3 py-1 text-xs font-bold text-obsidian"
                    }
                  >
                    {verified
                      ? "Register verified"
                      : pending
                        ? "Pending review"
                        : "Self-declared"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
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
    <section className="rounded-[24px] border border-border bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-obsidian">
        Service areas &amp; postcode coverage
      </h2>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-bold text-muted">Towns &amp; boroughs</h3>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {installer.serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-border bg-canvas px-3 py-1 text-xs font-semibold text-obsidian"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold text-muted">Postcode prefixes</h3>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {installer.postcodeAreas.map((pc) => (
              <li
                key={pc}
                className="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs font-bold text-obsidian tabular-nums"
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
      {/* Luminous #ADEED9 Mint Quote Invitation Poster */}
      <div className="rounded-[26px] bg-mint p-7 text-obsidian">
        <h2 className="text-xl font-bold tracking-tight text-obsidian">
          Request an installation quote
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-obsidian/80 sm:text-sm">
          Share your UK postcode, parking setup, and preferred charger—matched
          directly with no obligation.
        </p>

        <div className="mt-5 space-y-2.5">
          <Link
            href={`/request-a-quote?installer=${installer.slug}`}
            rel="nofollow"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-obsidian px-6 text-sm font-bold text-white transition-colors hover:bg-forest"
          >
            <span>Request free quote</span>
            <ArrowUpRight className="h-4 w-4 text-aqua" aria-hidden="true" />
          </Link>
          <CompareToggleButton
            installer={installer}
            className="h-11 w-full bg-white/85 hover:bg-white"
          />
        </div>

        <dl className="mt-6 space-y-3 border-t border-obsidian/15 pt-5 text-xs sm:text-sm">
          <div>
            <dt className="text-xs font-semibold text-obsidian/65">
              Base location
            </dt>
            <dd className="font-bold text-obsidian">
              {installer.cityName}, {installer.region}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-obsidian/65">
              Customer sectors
            </dt>
            <dd className="font-semibold capitalize text-obsidian">
              {installer.segments.join(" & ")}
            </dd>
          </div>
          {installer.openingHours ? (
            <div>
              <dt className="text-xs font-semibold text-obsidian/65">
                Opening hours
              </dt>
              <dd className="font-medium text-obsidian">
                {installer.openingHours.summary}
              </dd>
            </div>
          ) : null}
          {installer.contact.phoneDisplay ? (
            <div>
              <dt className="text-xs font-semibold text-obsidian/65">
                Telephone
              </dt>
              <dd>
                <a
                  href={`tel:${installer.contact.phoneDisplay.replace(/[^0-9+]/g, "")}`}
                  className="font-bold text-obsidian underline underline-offset-4 tabular-nums"
                >
                  {installer.contact.phoneDisplay}
                </a>
              </dd>
            </div>
          ) : null}
          {installer.contact.emailDisplay ? (
            <div>
              <dt className="text-xs font-semibold text-obsidian/65">Email</dt>
              <dd>
                <a
                  href={`mailto:${installer.contact.emailDisplay}`}
                  className="break-all font-bold text-obsidian underline underline-offset-4"
                >
                  {installer.contact.emailDisplay}
                </a>
              </dd>
            </div>
          ) : null}
          {installer.contact.websiteUrl ? (
            <div>
              <dt className="text-xs font-semibold text-obsidian/65">
                Website
              </dt>
              <dd>
                <a
                  href={installer.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-obsidian underline underline-offset-4"
                >
                  Visit company website &nearr;
                </a>
              </dd>
            </div>
          ) : null}
          {!installer.contact.websiteUrl &&
          !installer.contact.phoneDisplay &&
          !installer.contact.emailDisplay ? (
            <div>
              <dt className="text-xs font-semibold text-obsidian/65">
                Direct contact
              </dt>
              <dd className="text-xs text-obsidian/75">
                {installer.isDemoRecord
                  ? "Demonstration record — live verified profiles display confirmed business contact channels."
                  : "Use the quote request button above to contact this installer directly."}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      {/* Warm #FFEDF3 Blush Business Ownership Claim Card */}
      <div className="rounded-[24px] bg-blush p-6 text-obsidian">
        <h3 className="text-base font-bold text-obsidian">
          Is this your electrical business?
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-obsidian/75">
          Claim this profile to verify your NICEIC, NAPIT, or OZEV registration
          and manage postcode coverage.
        </p>
        <div className="mt-4">
          <Link
            href={`/for-installers?claim=${installer.slug}#claim`}
            rel="nofollow"
            className="inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-4 text-xs font-bold text-obsidian transition-colors hover:bg-obsidian hover:text-white"
          >
            Claim this profile
          </Link>
        </div>
      </div>
    </aside>
  );
}
