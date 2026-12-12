import { Search, ShieldCheck, Send } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Search,
      title: "Search by city or postcode",
      description:
        "Filter UK installation companies by coverage area, residential or commercial capability, supported charger brands, and electrical scheme verification.",
    },
    {
      step: "02",
      icon: ShieldCheck,
      title: "Compare verified credentials",
      description:
        "Review exactly what has been checked—from company registration to NICEIC, NAPIT, SELECT, ECA, or OZEV status—without guesswork or fabricated ratings.",
    },
    {
      step: "03",
      icon: Send,
      title: "Request tailored quotes",
      description:
        "Share your property type, parking setup, and preferred charger. Your enquiry is matched with relevant local installers who cover your postcode.",
    },
  ];

  return (
    <section className="relative border-b border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-4xl">
            How EVInstallConnect works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            A clear, structured process for shortlisting qualified UK EV charge
            point installers.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Luminous connecting beam on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 right-10 top-12 hidden h-px bg-gradient-to-r from-teal/20 via-aqua to-teal/20 md:block"
          />

          <ol className="grid gap-5 md:grid-cols-3">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.step}>
                  <SpotlightCard className="h-full">
                    <div className="flex h-full flex-col p-6">
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-aqua shadow-xs">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-sm font-bold text-teal tabular-nums">
                          Step {item.step}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-forest">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/80">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
