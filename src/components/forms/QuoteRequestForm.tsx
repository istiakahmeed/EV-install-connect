"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, ShieldCheck, Zap } from "lucide-react";
import {
  quoteRequestSchema,
  type QuoteRequestInput,
} from "@/lib/validation/forms";
import { CHARGER_BRANDS } from "@/lib/data/catalog";
import { UK_CITIES } from "@/lib/data/locations";
import { extractPostcodeArea } from "@/lib/utils/postcode";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils/cn";
import { siteConfig } from "@/config/site";
import {
  isClientTurnstileActive,
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/forms/TurnstileWidget";

interface MatchedInstallerSummary {
  slug: string;
  name: string;
  cityName: string;
  isDemoRecord: boolean;
  certificationVerified: boolean;
}

interface QuoteSuccessResponse {
  referenceId: string;
  postcode: string;
  auditNote: string;
  matchedInstallers: MatchedInstallerSummary[];
}

const STEPS = [
  { id: 1, title: "Property & charger" },
  { id: 2, title: "Parking & timeframe" },
  { id: 3, title: "Contact & consent" },
] as const;

const VALID_INSTALL_TYPES = new Set<QuoteRequestInput["installationType"]>([
  "home-ev-charger",
  "solar-ev-integration",
  "landlord-flat",
  "workplace-commercial",
  "fleet-depot",
]);

const VALID_BRANDS = new Set<QuoteRequestInput["preferredBrand"]>([
  "no-preference",
  ...CHARGER_BRANDS.map((b) => b.slug),
]);

export function QuoteRequestForm({
  preferredInstallerSlug,
  preferredInstallerName,
  initialInstallationType,
  initialPostcode,
  initialBrand,
  initialNotes,
}: {
  preferredInstallerSlug?: string;
  preferredInstallerName?: string;
  initialInstallationType?: string;
  initialPostcode?: string;
  initialBrand?: string;
  initialNotes?: string;
}) {
  const safeInstallType: QuoteRequestInput["installationType"] =
    initialInstallationType &&
    VALID_INSTALL_TYPES.has(
      initialInstallationType as QuoteRequestInput["installationType"]
    )
      ? (initialInstallationType as QuoteRequestInput["installationType"])
      : "home-ev-charger";

  const safeBrand: QuoteRequestInput["preferredBrand"] =
    initialBrand &&
    VALID_BRANDS.has(initialBrand as QuoteRequestInput["preferredBrand"])
      ? (initialBrand as QuoteRequestInput["preferredBrand"])
      : "no-preference";

  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [successData, setSuccessData] =
    React.useState<QuoteSuccessResponse | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<QuoteRequestInput>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      postcode: initialPostcode ?? "",
      propertyType: "semi-detached-house",
      installationType: safeInstallType,
      preferredBrand: safeBrand,
      alreadyOwnsCharger: "no",
      parkingSituation: "private-driveway",
      timeframe: "within-1-month",
      projectNotes: initialNotes ?? "",
      fullName: "",
      email: "",
      phone: "",
      preferredInstallerSlug: preferredInstallerSlug ?? "",
      privacyConsent: undefined as unknown as true,
      marketingOptIn: false,
      companyWebsiteHp: "",
    },
    mode: "onTouched",
  });

  const watchedPostcode = watch("postcode");
  const matchedDnoCity = React.useMemo(() => {
    const area = extractPostcodeArea(watchedPostcode || "");
    if (!area) return null;
    return (
      UK_CITIES.find((c) =>
        c.postcodeAreas.some((p) => p.toUpperCase() === area.toUpperCase())
      ) ?? null
    );
  }, [watchedPostcode]);

  const handleNext = async () => {
    setServerError(null);
    if (step === 1) {
      const valid = await trigger([
        "postcode",
        "propertyType",
        "installationType",
        "preferredBrand",
        "alreadyOwnsCharger",
      ]);
      if (valid) setStep(2);
    } else if (step === 2) {
      const valid = await trigger([
        "parkingSituation",
        "timeframe",
        "projectNotes",
      ]);
      if (valid) setStep(3);
    }
  };

  const onSubmit = async (values: QuoteRequestInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const json = (await response.json()) as {
        ok: boolean;
        error?: string;
        referenceId?: string;
        postcode?: string;
        auditNote?: string;
        matchedInstallers?: MatchedInstallerSummary[];
      };

      if (!response.ok || !json.ok) {
        setServerError(
          json.error ?? "Unable to submit your quote request. Please try again."
        );
        return;
      }

      setSuccessData({
        referenceId: json.referenceId ?? "EVQ-SUBMITTED",
        postcode: json.postcode ?? values.postcode,
        auditNote: json.auditNote ?? "",
        matchedInstallers: json.matchedInstallers ?? [],
      });
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please check your connection and try again."
      );
    } finally {
      turnstileRef.current?.reset();
    }
  };

  if (successData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[26px] border border-border-strong bg-white p-7 sm:p-9"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-brand"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-xl font-semibold text-forest">
              Quote request received
            </h2>
            <p className="mt-1 text-sm text-muted tabular-nums">
              Reference: <span className="font-semibold text-forest">{successData.referenceId}</span>{" "}
              &middot; Postcode: <span className="font-semibold text-forest">{successData.postcode}</span>
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink/85">
          {successData.auditNote}
        </p>

        {successData.matchedInstallers.length > 0 ? (
          <div className="mt-6 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-forest">
              Matched installers for {successData.postcode}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {successData.matchedInstallers.map((installer) => (
                <li
                  key={installer.slug}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-canvas px-4 py-3 text-sm"
                >
                  <div>
                    <Link
                      href={`/installers/${installer.slug}`}
                      className="font-medium text-forest hover:text-brand transition-colors"
                    >
                      {installer.name}
                    </Link>
                    <p className="text-xs text-muted">{installer.cityName}</p>
                  </div>
                  {installer.certificationVerified ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Certification verified
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-6 rounded-md border border-border bg-canvas p-4 text-sm text-muted">
            {siteConfig.isDemoMode
              ? `No demonstration listings currently cover ${successData.postcode}. You can browse all UK locations in the directory.`
              : `No listed installers currently auto-matched ${successData.postcode}. Our team has logged your enquiry and you can browse all UK locations in the directory.`}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/installers" variant="outline" size="md">
            Browse directory
          </ButtonLink>
          <ButtonLink href="/guides/ev-charger-installation-cost-uk" variant="ghost" size="md">
            Read UK installation cost guide
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[26px] border border-border-strong bg-white p-7 shadow-[0_20px_50px_-30px_rgba(5,25,25,0.18)] sm:p-9"
    >
      {preferredInstallerName ? (
        <div className="mb-6 rounded-2xl bg-mint px-4 py-3 text-sm font-semibold text-obsidian">
          Requesting a quote including{" "}
          <span className="font-bold">{preferredInstallerName}</span>.
        </div>
      ) : null}

      {initialNotes ? (
        <div className="mb-6 rounded-2xl bg-mint/55 px-4 py-3 text-xs font-bold text-obsidian">
          Pre-filled from your UK Installation Planner selection — you can edit
          any detail below.
        </div>
      ) : null}

      {/* Progress indicator + Anti-Spam Pledge */}
      <nav aria-label="Quote form progress" className="mb-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-obsidian">
            Step {step} of 3
          </span>
          <span className="rounded-full bg-canvas px-3 py-1 font-semibold text-obsidian ring-1 ring-border">
            Max 3 local pros &middot; Zero call-centre spam
          </span>
        </div>
        <ol className="grid grid-cols-3 gap-2">
          {STEPS.map((s) => {
            const isCurrent = step === s.id;
            const isComplete = step > s.id;
            return (
              <li key={s.id} className="flex flex-col gap-1.5">
                <div
                  className={cn(
                    "h-1.5 w-full rounded-full transition-colors",
                    isComplete || isCurrent ? "bg-teal" : "bg-border"
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-semibold",
                    isCurrent
                      ? "text-obsidian"
                      : isComplete
                        ? "text-brand"
                        : "text-muted"
                  )}
                >
                  {s.id}. {s.title}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsiteHp">Leave blank</label>
        <input
          id="companyWebsiteHp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsiteHp")}
        />
      </div>

      {step === 1 ? (
        <div className="space-y-5">
          <div>
            <Input
              label="UK postcode"
              placeholder="e.g. SW1A 1AA or M1 1AE"
              autoComplete="postal-code"
              required
              error={errors.postcode?.message}
              {...register("postcode")}
            />
            {matchedDnoCity ? (
              <div className="mt-2.5 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-mint/75 px-3.5 py-1.5 text-xs font-bold text-obsidian">
                <Zap className="h-3.5 w-3.5 fill-current text-obsidian" aria-hidden="true" />
                <span>
                  {matchedDnoCity.name} coverage &middot; DNO:{" "}
                  {matchedDnoCity.dnoName}
                </span>
              </div>
            ) : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              label="Property type"
              required
              error={errors.propertyType?.message}
              options={[
                { value: "detached-house", label: "Detached house" },
                { value: "semi-detached-house", label: "Semi-detached house" },
                { value: "terraced-house", label: "Terraced house" },
                { value: "flat-apartment", label: "Flat / apartment" },
                { value: "commercial-premises", label: "Commercial / workplace" },
                { value: "rental-portfolio", label: "Landlord / rental property" },
              ]}
              {...register("propertyType")}
            />

            <Select
              label="Installation type"
              required
              error={errors.installationType?.message}
              options={[
                { value: "home-ev-charger", label: "Home EV charger (7kW)" },
                { value: "solar-ev-integration", label: "Solar PV & EV integration" },
                { value: "landlord-flat", label: "Landlord or residential block" },
                { value: "workplace-commercial", label: "Workplace / commercial bays" },
                { value: "fleet-depot", label: "Fleet & depot charging" },
              ]}
              {...register("installationType")}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              label="Preferred charger brand"
              required
              error={errors.preferredBrand?.message}
              options={[
                { value: "no-preference", label: "No preference — advise me" },
                ...CHARGER_BRANDS.map((b) => ({ value: b.slug, label: b.name })),
              ]}
              {...register("preferredBrand")}
            />

            <Select
              label="Do you already own a charger?"
              required
              error={errors.alreadyOwnsCharger?.message}
              options={[
                { value: "no", label: "No — supply and install" },
                { value: "yes", label: "Yes — installation only" },
              ]}
              {...register("alreadyOwnsCharger")}
            />
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              label="Parking situation"
              required
              error={errors.parkingSituation?.message}
              options={[
                { value: "private-driveway", label: "Private driveway" },
                { value: "private-garage", label: "Private garage" },
                { value: "allocated-bay", label: "Allocated residential bay" },
                { value: "commercial-car-park", label: "Commercial car park" },
                { value: "on-street-only", label: "On-street parking only" },
              ]}
              {...register("parkingSituation")}
            />

            <Select
              label="Preferred installation timeframe"
              required
              error={errors.timeframe?.message}
              options={[
                { value: "asap", label: "As soon as possible" },
                { value: "within-1-month", label: "Within 1 month" },
                { value: "1-to-3-months", label: "1 to 3 months" },
                { value: "planning-ahead", label: "Planning ahead (3+ months)" },
              ]}
              {...register("timeframe")}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="projectNotes"
              className="block text-sm font-medium text-ink"
            >
              Additional project information (optional)
            </label>
            <textarea
              id="projectNotes"
              rows={4}
              placeholder="Share helpful details such as approximate distance from your fuse box to the parking space, existing solar panels, or whether you are applying for an OZEV grant."
              className="block w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              {...register("projectNotes")}
            />
            {errors.projectNotes ? (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errors.projectNotes.message}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-5">
          <Input
            label="Full name"
            autoComplete="name"
            required
            error={errors.fullName?.message}
            {...register("fullName")}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Email address"
              type="email"
              autoComplete="email"
              required
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              label="UK telephone number"
              type="tel"
              autoComplete="tel"
              placeholder="07700 900000"
              required
              error={errors.phone?.message}
              {...register("phone")}
            />
          </div>

          <div className="space-y-3 rounded-md border border-border bg-canvas p-4">
            <label className="flex items-start gap-2.5 text-sm text-ink cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-border-strong accent-brand"
                {...register("privacyConsent")}
              />
              <span className="leading-relaxed">
                I agree that EVInstallConnect may match my enquiry details with
                up to three relevant UK EV charger installers covering my
                postcode so they can provide installation quotes, in accordance
                with the{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-brand underline underline-offset-2 hover:text-forest"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.privacyConsent ? (
              <p role="alert" className="text-xs font-medium text-red-700">
                {errors.privacyConsent.message}
              </p>
            ) : null}

            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-border-strong accent-brand"
                {...register("marketingOptIn")}
              />
              <span>
                Optional: Send me occasional UK EV charging regulatory and grant
                updates from EVInstallConnect.
              </span>
            </label>
          </div>

          <TurnstileWidget
            ref={turnstileRef}
            action="quote_request"
            onTokenChange={setTurnstileToken}
          />
        </div>
      ) : null}

      {serverError ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
        {step > 1 ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
          >
            Back
          </Button>
        ) : (
          <span className="text-xs text-muted">Free, no-obligation quotes</span>
        )}

        {step < 3 ? (
          <Button type="button" variant="primary" onClick={handleNext}>
            Continue
          </Button>
        ) : (
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || (isClientTurnstileActive && !turnstileToken)}
          >
            {isSubmitting ? "Submitting enquiry..." : "Submit quote request"}
          </Button>
        )}
      </div>
    </form>
  );
}
