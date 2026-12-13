import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function InstallerCta() {
  return (
    <section className="bg-canvas pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[28px] bg-obsidian px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-aqua/15 px-3 py-1 text-xs font-bold text-aqua">
              For UK electrical contractors
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              NICEIC, NAPIT, or OZEV registered? Join the directory for free.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/for-installers#register"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-teal px-6 text-sm font-bold text-obsidian transition-colors hover:bg-aqua"
            >
              <span>List your business</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/for-installers"
              className="inline-flex h-12 items-center rounded-full border border-white/15 px-5 text-sm font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white"
            >
              How it works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
