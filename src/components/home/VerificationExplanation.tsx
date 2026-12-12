import { Building2, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function VerificationExplanation() {
  const pillars = [
    {
      icon: Building2,
      title: "Company claimed",
      description:
        "A verified representative of the installation business has claimed and manages the listing.",
    },
    {
      icon: CheckCircle2,
      title: "Company registration checked",
      description:
        "Active UK trading status is checked against public company records before showing a registration check.",
    },
    {
      icon: ShieldCheck,
      title: "Certification independently verified",
      description:
        "Competent person scheme membership (NICEIC, NAPIT, ECA, SELECT) or OZEV status is checked against official registers.",
    },
    {
      icon: PhoneCall,
      title: "Contact details confirmed",
      description:
        "Primary email, website, or telephone channels are confirmed so enquiries reach the right team.",
    },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-obsidian text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_25%,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[640px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(10,186,181,0.7) 0%, rgba(86,223,207,0.35) 55%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-aqua/30 bg-aqua/10 px-3 py-1 text-xs font-medium text-aqua">
              Verification architecture
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Transparent verification, never pay-to-win
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Many directories blur paid promotion with technical competence.
              EVInstallConnect separates verification checks into four distinct
              signals and shows when each check was last completed.
            </p>
            <div className="mt-6 rounded-2xl border border-blush/25 bg-blush/10 p-4 text-xs leading-relaxed text-blush">
              Any future sponsored placement is visibly labelled
              &ldquo;Sponsored&rdquo; and never grants an independent
              certification badge.
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.title} variant="dark">
                  <div className="p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-aqua/25 bg-aqua/10 text-aqua">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
