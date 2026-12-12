import Link from "next/link";
import type { CityLocation } from "@/types/location";
import { HoverLocationGrid } from "@/components/ui/HoverLocationGrid";

interface PopularLocationsProps {
  locations: Array<{ city: CityLocation; installerCount: number }>;
}

export function PopularLocations({ locations }: PopularLocationsProps) {
  const items = locations.map(({ city, installerCount }) => ({
    slug: city.slug,
    name: city.name,
    region: city.region,
    dnoName: city.dnoName,
    postcodeSample: city.postcodeAreas.slice(0, 4).join(", "),
    installerCount,
  }));

  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-3xl">
              Popular UK locations
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
              Browse EV charger installers by city, complete with regional DNO
              context and local housing guidance.
            </p>
          </div>
          <Link
            href="/ev-charger-installers"
            className="text-sm font-semibold text-brand hover:text-forest transition-colors"
          >
            View all UK locations
          </Link>
        </div>

        <div className="mt-8">
          <HoverLocationGrid items={items} />
        </div>
      </div>
    </section>
  );
}
