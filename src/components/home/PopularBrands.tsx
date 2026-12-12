import Link from "next/link";
import { CHARGER_BRANDS } from "@/lib/data/catalog";

export function PopularBrands() {
  const doubled = [...CHARGER_BRANDS, ...CHARGER_BRANDS];

  return (
    <section className="overflow-hidden border-b border-border bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
              Popular UK EV charger brands
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Find installers experienced with leading UK smart home and
              commercial charging hardware.
            </p>
          </div>
          <Link
            href="/installers"
            className="text-sm font-semibold text-brand hover:text-forest transition-colors"
          >
            Filter directory by brand
          </Link>
        </div>
      </div>

      {/* Aceternity-style infinite moving strip with edge masks */}
      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
        />

        <div className="flex w-max gap-4 animate-marquee px-4">
          {doubled.map((brand, idx) => (
            <Link
              key={`${brand.slug}-${idx}`}
              href={`/installers?brand=${brand.slug}`}
              aria-hidden={idx >= CHARGER_BRANDS.length ? true : undefined}
              tabIndex={idx >= CHARGER_BRANDS.length ? -1 : undefined}
              className="group flex w-72 shrink-0 flex-col justify-between rounded-2xl border border-border bg-canvas p-5 transition-colors hover:border-teal hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-forest group-hover:text-brand transition-colors">
                    {brand.name}
                  </h3>
                  <span className="rounded-full bg-mint/60 px-2.5 py-0.5 text-[11px] font-medium text-forest">
                    {brand.origin}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink/80">
                  {brand.summary}
                </p>
              </div>
              <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-muted">
                {brand.typicalUse}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
