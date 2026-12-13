import { Check, Clock, Building2, ShieldCheck } from "lucide-react";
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
        <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold text-obsidian">
          <ShieldCheck className="h-3.5 w-3.5 text-obsidian" aria-hidden="true" />
          Scheme verified
        </span>
      );
    }
    if (verification.companyClaimed) {
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-bold text-obsidian">
          <Building2 className="h-3.5 w-3.5 text-obsidian/70" aria-hidden="true" />
          Profile claimed
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-canvas px-3 py-1 text-xs font-semibold text-muted">
        Unclaimed listing
      </span>
    );
  }

  const checks = [
    {
      num: "01",
      label: "Company claimed",
      passed: verification.companyClaimed,
      detail: verification.companyClaimed
        ? "Verified business representative."
        : "Not yet claimed by business.",
    },
    {
      num: "02",
      label: "UK registration",
      passed: verification.companyRegistrationChecked,
      detail: verification.companyRegistrationChecked
        ? "Active UK trading status checked."
        : "Registration check pending.",
    },
    {
      num: "03",
      label: "Scheme verified",
      passed: verification.certificationIndependentlyVerified,
      detail: verification.certificationIndependentlyVerified
        ? "Confirmed on official scheme register."
        : "Pending independent register check.",
    },
    {
      num: "04",
      label: "Contact confirmed",
      passed: verification.contactDetailsConfirmed,
      detail: verification.contactDetailsConfirmed
        ? "Direct phone, email & postcodes checked."
        : "Contact channels pending confirmation.",
    },
  ];

  return (
    <ul
      className="grid gap-3 sm:grid-cols-2"
      aria-label="Verification status breakdown"
    >
      {checks.map((item) => (
        <li
          key={item.num}
          className={cn(
            "flex items-start justify-between gap-3 rounded-2xl p-4",
            item.passed ? "bg-mint/55 text-obsidian" : "bg-blush/75 text-obsidian"
          )}
        >
          <div>
            <span className="font-mono text-[11px] font-bold text-obsidian/60 tabular-nums">
              {item.num}
            </span>
            <p className="mt-0.5 text-sm font-bold text-obsidian">
              {item.label}
            </p>
            <p className="mt-0.5 text-xs text-obsidian/75">{item.detail}</p>
          </div>
          <span
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
              item.passed ? "bg-obsidian text-aqua" : "bg-white text-obsidian/60"
            )}
          >
            {item.passed ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
