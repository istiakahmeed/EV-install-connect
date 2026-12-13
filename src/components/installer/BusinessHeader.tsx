import { Calendar, MapPin, ShieldCheck } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { formatIsoDateUk } from "@/lib/utils/postcode";

export function BusinessHeader({ installer }: { installer: InstallerRecord }) {
  const verified = installer.verification.certificationIndependentlyVerified;

  return (
    <header className="overflow-hidden rounded-[28px] bg-obsidian p-7 text-white sm:p-10">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-5">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-aqua text-xl font-bold text-obsidian"
            aria-hidden="true"
          >
            {installer.monogram}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {installer.isSponsored ? (
                <span className="rounded-full bg-blush px-3 py-1 font-bold text-obsidian">
                  Sponsored
                </span>
              ) : null}
              {installer.isDemoRecord ? (
                <span className="rounded-full bg-white/12 px-3 py-1 font-semibold text-white/85">
                  Demonstration profile
                </span>
              ) : null}
              {verified ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-mint px-3 py-1 font-bold text-obsidian">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Scheme verified
                </span>
              ) : (
                <span className="rounded-full bg-blush px-3 py-1 font-bold text-obsidian">
                  Verification pending
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
              {installer.name}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-white/75 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-aqua" aria-hidden="true" />
                {installer.cityName}, {installer.region}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-4 w-4 text-aqua" aria-hidden="true" />
                Updated {formatIsoDateUk(installer.lastUpdatedAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl border-t border-white/12 pt-5 text-sm leading-relaxed text-white/80 sm:text-base">
        {installer.shortDescription}
      </p>
    </header>
  );
}
