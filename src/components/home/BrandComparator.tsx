import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import { CHARGER_BRANDS } from "@/lib/data/catalog";
import type { ChargerBrandSlug } from "@/types/installer";

const BRAND_SPECS: Record<
  ChargerBrandSlug,
  { power: string; model: string; accent: "mint" | "blush" | "canvas" }
> = {
  ohme: {
    power: "7.4kW · Octopus & OVO API",
    model: "Home Pro & ePod",
    accent: "mint",
  },
  hypervolt: {
    power: "7.4kW · UK Built & Solar",
    model: "Home 3 Pro",
    accent: "canvas",
  },
  "myenergi-zappi": {
    power: "7kW / 22kW · Eco+ Solar PV",
    model: "zappi GLO",
    accent: "mint",
  },
  "pod-point": {
    power: "7kW / 22kW · Home & Work",
    model: "Solo 3S",
    accent: "blush",
  },
  andersen: {
    power: "7kW / 22kW · Hidden Cable",
    model: "Andersen A3",
    accent: "canvas",
  },
  easee: {
    power: "Up to 22kW · Load Sharing",
    model: "Easee One",
    accent: "mint",
  },
  zaptec: {
    power: "22kW · Flats & Fleet Bays",
    model: "Zaptec Go & Pro",
    accent: "blush",
  },
  rolec: {
    power: "7.4kW / 22kW · Pedestals",
    model: "QUBEV & SecuriCharge",
    accent: "canvas",
  },
};

export function BrandComparator({
  brandCounts = {},
}: {
  brandCounts?: Partial<Record<ChargerBrandSlug, number>>;
}) {
  const marqueeItems = [...CHARGER_BRANDS, ...CHARGER_BRANDS];

  return (
    <section
      id="charger-brands"
      aria-labelledby="brands-marquee-heading"
      className="overflow-hidden border-b border-border bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="brands-marquee-heading"
              className="text-3xl font-bold leading-[1.06] tracking-[-0.035em] text-obsidian sm:text-5xl"
            >
              Every leading UK smart charger. Installed properly.
            </h2>
          </div>
          <Link
            href="/guides/how-to-choose-an-ev-charger-for-your-home"
            className="inline-flex items-center gap-1 text-xs font-bold text-obsidian underline decoration-teal decoration-2 underline-offset-4 hover:text-brand"
          >
            <span>Read charger buyer&rsquo;s guide</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Full-Bleed Kinetic Hardware Marquee */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32"
        />

        <div className="flex w-max gap-5 animate-marquee px-4">
          {marqueeItems.map((brand, idx) => {
            const spec = BRAND_SPECS[brand.slug];
            const count = brandCounts[brand.slug];
            const isDuplicate = idx >= CHARGER_BRANDS.length;

            const surfaceClass =
              spec.accent === "mint"
                ? "bg-mint/45 border-obsidian/10 hover:bg-mint"
                : spec.accent === "blush"
                  ? "bg-blush/75 border-obsidian/10 hover:bg-blush"
                  : "bg-canvas border-border hover:border-obsidian/30 hover:bg-white";

            return (
              <Link
                key={`${brand.slug}-${idx}`}
                href={`/installers?brand=${brand.slug}`}
                aria-hidden={isDuplicate ? true : undefined}
                tabIndex={isDuplicate ? -1 : undefined}
                className={`group flex w-80 shrink-0 flex-col justify-between rounded-[26px] border p-7 text-obsidian transition-all duration-200 hover:-translate-y-1 ${surfaceClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-obsidian shadow-2xs">
                      {brand.origin}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-obsidian/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-obsidian"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-obsidian">
                    {brand.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-obsidian/70">
                    {spec.model}
                  </p>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-obsidian/80">
                    {brand.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-obsidian/10 pt-4 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 text-obsidian">
                    <Zap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                    {spec.power}
                  </span>
                  {typeof count === "number" ? (
                    <span className="text-obsidian/65 tabular-nums">
                      {count} pros
                    </span>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
