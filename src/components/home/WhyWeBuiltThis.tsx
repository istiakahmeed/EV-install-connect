import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, X } from "lucide-react";

const BROKEN_STATUS_QUO = [
  {
    title: "Sold to 10+ call centres",
    detail: "Your phone rings non-stop with national brokers reselling your lead.",
  },
  {
    title: "Pay-to-win rankings",
    detail: "Paid ads masquerade as 'top approved' installers without register checks.",
  },
  {
    title: "Install-day price shocks",
    detail: "Nobody checks your DNO, main fuse, or looped supply until they arrive.",
  },
] as const;

const OUR_APPROACH = [
  {
    title: "Capped at max 3 local electricians",
    detail: "Matched strictly to your UK postcode—never sold to call-centre brokers.",
  },
  {
    title: "4-part open audit on every profile",
    detail: "Ownership, UK company status, NICEIC/OZEV registers & contact shown separately.",
  },
  {
    title: "DNO & cost clarity upfront",
    detail: "Know your grid operator and realistic UK installed cost before sharing details.",
  },
] as const;

export function WhyWeBuiltThis() {
  return (
    <section
      aria-labelledby="why-built-heading"
      className="border-b border-border bg-canvas py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clear, Human Mission Headline */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-obsidian ring-1 ring-border">
              Why we built EVInstallConnect
            </span>
            <h2
              id="why-built-heading"
              className="mt-4 text-3xl font-bold leading-[1.04] tracking-[-0.04em] text-obsidian sm:text-5xl"
            >
              Booking an EV charger shouldn&rsquo;t start with 12 spam calls.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-base leading-relaxed text-ink/80">
              Most UK quote aggregators auction your phone number and blur paid
              ads with electrical qualifications. We built a transparent
              alternative.
            </p>
          </div>
        </div>

        {/* High-Contrast 2-Card Swiss Comparison: Blush (Old Way) vs Obsidian (Our Way) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left (5 cols): Typical UK Lead Aggregators (#FFEDF3 Blush) */}
          <div className="flex flex-col justify-between rounded-[26px] bg-blush p-7 text-obsidian sm:p-9 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold text-obsidian">
                Typical UK quote aggregators
              </span>

              <ul className="mt-7 space-y-5">
                {BROKEN_STATUS_QUO.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-obsidian/70"
                      aria-hidden="true"
                    >
                      <X className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="text-base font-bold text-obsidian">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-obsidian/75 sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 border-t border-obsidian/12 pt-4 text-xs font-semibold text-obsidian/70">
              Opaque lead brokering hurts both homeowners and honest electricians.
            </p>
          </div>

          {/* Right (7 cols): EVInstallConnect Standard (#051919 Obsidian) */}
          <div className="flex flex-col justify-between rounded-[26px] bg-obsidian p-7 text-white sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-aqua/15 px-3 py-1 text-xs font-bold text-aqua">
                  The EVInstallConnect standard
                </span>
                <span className="text-xs font-semibold text-mint">
                  100% free for UK homeowners &amp; fleets
                </span>
              </div>

              <ul className="mt-7 space-y-5">
                {OUR_APPROACH.map((item) => (
                  <li key={item.title} className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-aqua text-obsidian"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </span>
                    <div>
                      <p className="text-base font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/75 sm:text-sm">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#explore-installers"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-teal px-4 text-xs font-bold text-obsidian transition-colors hover:bg-aqua"
                >
                  <span>Inspect local pros</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#installation-planner"
                  className="inline-flex h-10 items-center rounded-full border border-white/20 px-4 text-xs font-semibold text-white transition-colors hover:border-white/50"
                >
                  Check UK guide price
                </a>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-xs font-bold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint"
              >
                <span>Our audit charter</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
