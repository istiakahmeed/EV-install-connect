import { CheckCircle2, Building2, ShieldCheck, PhoneCall } from "lucide-react";
import type { VerificationStatus } from "@/types/installer";
import { cn } from "@/lib/utils/cn";

export function VerificationBadge({
  verification,
  compact = false,
}: {
  verification: VerificationStatus;
  compact?: boolean;
}) {
  if (compact) {
    if (verification.certificationIndependentlyVerified) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/35 bg-mint/55 px-2.5 py-0.5 text-xs font-medium text-forest">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          Certification verified
        </span>
      );
    }
    if (verification.companyClaimed) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-blush/80 px-2.5 py-0.5 text-xs font-medium text-forest">
          <Building2 className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          Profile claimed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-2.5 py-0.5 text-xs font-medium text-muted">
        Unclaimed listing
      </span>
    );
  }

  const checks = [
    {
      label: "Company claimed",
      passed: verification.companyClaimed,
      icon: Building2,
      detail: verification.companyClaimed
        ? "Business representative has claimed this profile."
        : "Not yet claimed by the business.",
    },
    {
      label: "Company registration checked",
      passed: verification.companyRegistrationChecked,
      icon: CheckCircle2,
      detail: verification.companyRegistrationChecked
        ? "UK business registration status checked."
        : "Registration check pending.",
    },
    {
      label: "Certification independently verified",
      passed: verification.certificationIndependentlyVerified,
      icon: ShieldCheck,
      detail: verification.certificationIndependentlyVerified
        ? "Electrical scheme or OZEV status confirmed against official register."
        : "Declared qualifications have not yet been independently verified.",
    },
    {
      label: "Contact details confirmed",
      passed: verification.contactDetailsConfirmed,
      icon: PhoneCall,
      detail: verification.contactDetailsConfirmed
        ? "Primary business contact channels confirmed."
        : "Contact channels not yet confirmed.",
    },
  ];

  return (
    <ul
      className="grid gap-2.5 sm:grid-cols-2"
      aria-label="Verification status breakdown"
    >
      {checks.map((item) => {
        const Icon = item.icon;
        return (
          <li
            key={item.label}
            className={cn(
              "flex items-start gap-2.5 rounded-lg border p-3.5 text-sm",
              item.passed
                ? "border-teal/30 bg-mint/30"
                : "border-border bg-canvas"
            )}
          >
            <Icon
              className={cn(
                "mt-0.5 h-4 w-4 shrink-0",
                item.passed ? "text-brand" : "text-muted/70"
              )}
              aria-hidden="true"
            />
            <div>
              <p
                className={cn(
                  "font-medium leading-snug",
                  item.passed ? "text-forest" : "text-muted"
                )}
              >
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-muted leading-relaxed">
                {item.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
