"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  contactEnquirySchema,
  type ContactEnquiryInput,
} from "@/lib/validation/forms";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  isClientTurnstileActive,
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/forms/TurnstileWidget";

export function ContactEnquiryForm() {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState("");
  const turnstileRef = React.useRef<TurnstileWidgetHandle>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: {
      name: "",
      email: "",
      topic: "general",
      message: "",
      companyWebsiteHp: "",
    },
  });

  const onSubmit = async (values: ContactEnquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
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
        setServerError(json.error ?? "Unable to send your enquiry right now.");
        return;
      }
      setSubmittedRef(json.referenceId ?? "EVM-SENT");
    } catch {
      setServerError("Network error while sending your message. Please try again.");
    } finally {
      turnstileRef.current?.reset();
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[26px] bg-mint p-7 text-obsidian"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-brand"
            aria-hidden="true"
          />
          <div>
            <h3 className="text-base font-bold text-obsidian">
              Message received
            </h3>
            <p className="mt-1 text-sm text-obsidian/80 tabular-nums">
              Reference:{" "}
              <span className="font-bold text-obsidian">{submittedRef}</span>
            </p>
            <p className="mt-2 text-sm text-obsidian/85">
              Thank you for getting in touch. Our UK team logs every enquiry and
              typically responds within two working days.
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
          label="Your name"
          autoComplete="name"
          required
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email address"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <Select
        label="Enquiry topic"
        required
        error={errors.topic?.message}
        options={[
          { value: "general", label: "General directory question" },
          { value: "installer-support", label: "Installer listing or verification support" },
          { value: "editorial-correction", label: "Editorial or OZEV grant correction" },
          { value: "privacy-gdpr", label: "UK GDPR / data privacy request" },
          { value: "partnership", label: "Commercial or partnership enquiry" },
        ]}
        {...register("topic")}
      />

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Message <span className="text-brand">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us how we can help..."
          className="block w-full rounded-md border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          {...register("message")}
        />
        {errors.message ? (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <TurnstileWidget
        ref={turnstileRef}
        action="contact_enquiry"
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
        {isSubmitting ? "Sending message..." : "Send message"}
      </Button>
    </form>
  );
}
