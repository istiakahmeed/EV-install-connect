"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  businessRegistrationSchema,
  type BusinessRegistrationInput,
} from "@/lib/validation/forms";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  isClientTurnstileActive,
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/forms/TurnstileWidget";

export function BusinessRegistrationForm() {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BusinessRegistrationInput>({
    resolver: zodResolver(businessRegistrationSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      city: "",
      postcodeAreas: "",
      schemeMembership: "NICEIC",
      schemeRegistrationNumber: "",
      ozevAuthorised: "no",
      segments: "both",
      websiteUrl: "",
      consentAccuracy: undefined as unknown as true,
      companyWebsiteHp: "",
    },
  });

  const onSubmit = async (values: BusinessRegistrationInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/installers/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          ...(turnstileToken ? { turnstileToken } : {}),
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setServerError(json.error ?? "Unable to submit application.");
        return;
      }
      setSubmittedRef(json.referenceId ?? "EVB-SUBMITTED");
    } catch {
      setServerError("Network error while submitting. Please try again.");
    } finally {
      turnstileRef.current?.reset();
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-[26px] bg-mint p-7 text-obsidian"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" />
          <div>
            <h3 className="text-base font-semibold text-forest">
              Business listing application received
            </h3>
            <p className="mt-1 text-sm text-muted tabular-nums">
              Reference: <span className="font-semibold text-forest">{submittedRef}</span>
            </p>
            <p className="mt-2 text-sm text-ink/85">
              Our verification team reviews UK company registration, competent
              person scheme records, and contact channels before publishing
              verified credentials.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[26px] border border-border-strong bg-white p-7 shadow-[0_18px_46px_-28px_rgba(5,25,25,0.16)] sm:p-9"
    >
      <div className="hidden" aria-hidden="true">
        <input type="text" tabIndex={-1} {...register("companyWebsiteHp")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Company name"
          required
          error={errors.companyName?.message}
          {...register("companyName")}
        />
        <Input
          label="Primary contact name"
          required
          error={errors.contactName?.message}
          {...register("contactName")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Work email"
          type="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Business telephone"
          type="tel"
          required
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Base UK city or town"
          required
          error={errors.city?.message}
          {...register("city")}
        />
        <Input
          label="Postcode areas covered"
          placeholder="e.g. SW, W, TW, KT"
          required
          error={errors.postcodeAreas?.message}
          {...register("postcodeAreas")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Select
          label="Electrical scheme"
          required
          error={errors.schemeMembership?.message}
          options={[
            { value: "NICEIC", label: "NICEIC" },
            { value: "NAPIT", label: "NAPIT" },
            { value: "ECA", label: "ECA" },
            { value: "SELECT", label: "SELECT (Scotland)" },
            { value: "OTHER", label: "Other UK scheme" },
            { value: "NONE", label: "Not currently registered" },
          ]}
          {...register("schemeMembership")}
        />
        <Input
          label="Scheme membership number"
          placeholder="Optional for initial check"
          error={errors.schemeRegistrationNumber?.message}
          {...register("schemeRegistrationNumber")}
        />
        <Select
          label="OZEV authorised?"
          required
          error={errors.ozevAuthorised?.message}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          {...register("ozevAuthorised")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="Installation focus"
          required
          error={errors.segments?.message}
          options={[
            { value: "both", label: "Residential & commercial" },
            { value: "residential", label: "Residential only" },
            { value: "commercial", label: "Commercial & fleet only" },
          ]}
          {...register("segments")}
        />
        <Input
          label="Company website (optional)"
          type="url"
          placeholder="https://example.co.uk"
          error={errors.websiteUrl?.message}
          {...register("websiteUrl")}
        />
      </div>

      <div className="rounded-md border border-border bg-canvas p-4">
        <label className="flex items-start gap-2.5 text-sm text-ink cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border-strong accent-brand"
            {...register("consentAccuracy")}
          />
          <span>
            I confirm these business details are accurate and understand that
            EVInstallConnect independently checks scheme registrations before
            displaying verification badges.
          </span>
        </label>
        {errors.consentAccuracy ? (
          <p role="alert" className="mt-2 text-xs font-medium text-red-700">
            {errors.consentAccuracy.message}
          </p>
        ) : null}
      </div>

      <TurnstileWidget
        ref={turnstileRef}
        action="business_register"
        onTokenChange={setTurnstileToken}
      />

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      <Button
        type="submit"
        variant="primary"
        disabled={isSubmitting || (isClientTurnstileActive && !turnstileToken)}
      >
        {isSubmitting ? "Submitting application..." : "Submit free listing"}
      </Button>
    </form>
  );
}
