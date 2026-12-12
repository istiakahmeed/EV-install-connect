import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export function TrustAndInstallerSplit() {
  const checks = [
    {
      num: "01",
      title: "Company claimed",
      detail: "Managed directly by a verified company representative.",
    },
    {
      num: "02",
      title: "Registration checked",
      detail: "UK trading status verified against public company records.",
    },
    {
      num: "03",
      title: "Scheme verified",
      detail: "NICEIC, NAPIT, ECA, SELECT, or OZEV confirmed on registers.",
    },
    {
      num: "04",
      title: "Contact confirmed",
      detail: "Direct business channels confirmed so enquiries land reliably.",
    },
  ];

  return (
    <section className="border-b border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left (6 cols): For Homeowners & Businesses — Verification Architecture */}
          <div className="flex flex-col justify-between rounded-[26px] border border-border bg-white p-7 sm:p-10 lg:col-span-6">
            <div>
              <span className="inline-flex rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-obsidian ring-1 ring-border">
                For homeowners &amp; businesses
              </span>
              <h2 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
                Transparent verification, never pay-to-win
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                We separate commercial visibility from electrical competence so
                you always know what has been checked.
              </p>

              <ol className="mt-7 grid gap-4 sm:grid-cols-2">
                {checks.map((item) => (
                  <li
                    key={item.num}
                    className="rounded-2xl border border-border bg-canvas/70 p-4"
                  >
                    <span className="font-[family-name:var(--font-display)] text-xs font-bold text-teal tabular-nums">
                      {item.num}
                    </span>
                    <p className="mt-1 text-sm font-bold text-obsidian">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-7 rounded-2xl bg-blush px-4 py-3 text-xs font-medium text-obsidian">
              Any future sponsored placement is visibly labelled
              &ldquo;Sponsored&rdquo; and never grants an independent
              certification badge.
            </div>
          </div>

          {/* Right (6 cols): For UK Electrical Contractors — Luminous #ADEED9 Mint Card */}
          <div className="flex flex-col justify-between rounded-[26px] bg-mint p-7 text-obsidian sm:p-10 lg:col-span-6">
            <div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-obsidian">
                For UK electrical contractors
              </span>
              <h2 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-obsidian sm:text-3xl">
                Grow your UK EV charger installation pipeline
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-obsidian/80 sm:text-base">
                Create a free business profile, display independently verified
                scheme credentials, and receive structured installation
                enquiries matched strictly to your postcodes.
              </p>

              <ul className="mt-7 space-y-3 border-t border-obsidian/15 pt-6 text-sm font-medium text-obsidian">
                {[
                  "Free standard listing with postcode coverage & charger brands",
                  "Independent verification for NICEIC, NAPIT, ECA, SELECT & OZEV",
                  "Structured enquiries with property, parking & timeframe details",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-obsidian text-aqua">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-obsidian/15 pt-6">
              <Link
                href="/for-installers#register"
                className="inline-flex h-12 items-center gap-1.5 rounded-full bg-obsidian px-6 text-sm font-bold text-white hover:bg-forest transition-colors"
              >
                List your business
                <ArrowUpRight className="h-4 w-4 text-aqua" aria-hidden="true" />
              </Link>
              <Link
                href="/for-installers"
                className="inline-flex h-12 items-center rounded-full bg-white px-5 text-sm font-semibold text-obsidian hover:bg-canvas transition-colors"
              >
                How listings work
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
