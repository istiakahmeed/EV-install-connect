import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const MANIFESTO_CHECKS = [
  {
    num: "01",
    title: "Profile claimed",
    detail: "Verified ownership by an authorised representative of the firm.",
  },
  {
    num: "02",
    title: "UK registered",
    detail: "Active company registration cross-checked against public records.",
  },
  {
    num: "03",
    title: "Scheme audited",
    detail: "Checked directly on NICEIC, NAPIT, ECA, SELECT, or OZEV registers.",
  },
  {
    num: "04",
    title: "Contact confirmed",
    detail: "Direct phone, email, and postcode coverage verified for quotes.",
  },
] as const;

export function TrustAndInstallerSplit() {
  return (
    <section
      aria-labelledby="manifesto-heading"
      className="border-b border-obsidian/10 bg-mint py-22 text-obsidian lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="manifesto-heading"
              className="text-3xl font-bold leading-[1.03] tracking-[-0.04em] text-obsidian sm:text-5xl lg:text-[3.6rem]"
            >
              Four independent checks. Zero pay-to-win badges.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-base leading-relaxed text-obsidian/80">
              Sponsored visibility never buys an electrical credential. Every
              listing displays what has been checked—clearly and separately.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-obsidian/45 decoration-2 underline-offset-4 hover:decoration-obsidian"
            >
              <span>Read our verification methodology</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4 Bold Swiss Top-Ruled Architectural Columns */}
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:mt-18 lg:grid-cols-4">
          {MANIFESTO_CHECKS.map((item) => (
            <li
              key={item.num}
              className="border-t-2 border-obsidian pt-5"
            >
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.04em] text-obsidian tabular-nums sm:text-5xl">
                {item.num}
              </span>
              <h3 className="mt-4 text-lg font-bold text-obsidian">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-obsidian/75">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
