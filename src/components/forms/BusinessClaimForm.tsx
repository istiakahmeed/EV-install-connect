"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  businessClaimSchema,
  type BusinessClaimInput,
} from "@/lib/validation/forms";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  isClientTurnstileActive,
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/forms/TurnstileWidget";

export function BusinessClaimForm({
  defaultSlug = "",
}: {
  defaultSlug?: string;
}) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BusinessClaimInput>({
    resolver: zodResolver(businessClaimSchema),
    defaultValues: {
      installerSlug: defaultSlug,
      claimantName: "",
      roleInCompany: "",
      businessEmail: "",
      verificationNote: "",
      companyWebsiteHp: "",
    },
  });

  const onSubmit = async (values: BusinessClaimInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/installers/claim", {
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
        setServerError(json.error ?? "Unable to submit claim request.");
        return;
      }
      setSubmittedRef(json.referenceId ?? "EVC-SUBMITTED");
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
              Profile claim logged
            </h3>
            <p className="mt-1 text-sm text-muted tabular-nums">
              Reference: <span className="font-semibold text-forest">{submittedRef}</span>
            </p>
            <p className="mt-2 text-sm text-ink/85">
              We verify domain email ownership and Companies House or scheme
              records before transferring profile management.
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
          label="Profile slug or company name"
          placeholder="e.g. your-company-name"
          required
          error={errors.installerSlug?.message}
          {...register("installerSlug")}
        />
        <Input
          label="Your full name"
          required
          error={errors.claimantName?.message}
          {...register("claimantName")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Role in company"
          placeholder="e.g. Director, Operations Manager"
          required
          error={errors.roleInCompany?.message}
          {...register("roleInCompany")}
        />
        <Input
          label="Business email address"
          type="email"
          required
          error={errors.businessEmail?.message}
          {...register("businessEmail")}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="verificationNote"
          className="block text-sm font-medium text-ink"
        >
          Verification details <span className="text-brand">*</span>
        </label>
        <textarea
          id="verificationNote"
          rows={3}
          placeholder="Include your Companies House number or NICEIC/NAPIT/ECA/SELECT registration ID to speed up ownership checks."
          className="block w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          {...register("verificationNote")}
        />
        {errors.verificationNote ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errors.verificationNote.message}
          </p>
        ) : null}
      </div>

      <TurnstileWidget
        ref={turnstileRef}
        action="business_claim"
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
        variant="outline"
        disabled={isSubmitting || (isClientTurnstileActive && !turnstileToken)}
      >
        {isSubmitting ? "Submitting claim..." : "Submit profile claim"}
      </Button>
    </form>
  );
}
