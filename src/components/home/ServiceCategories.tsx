import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Home,
  Sun,
  Gauge,
  Truck,
  KeyRound,
} from "lucide-react";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ServiceCategories() {
  return (
    <section className="relative border-b border-border bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-forest sm:text-4xl">
            Installation services for homes and businesses
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Filter the UK directory by exact electrical scope—from single-phase
            home driveways to load-managed workplace car parks.
          </p>
        </div>

        <BentoGrid className="mt-12">
          {/* Tile 1: Hero Commercial & Workplace (spans 4 cols) */}
          <SpotlightCard className="md:col-span-4">
            <Link
              href="/installers?service=workplace-commercial-charging"
              className="group flex h-full flex-col justify-between p-6"
            >
              <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/65 px-2.5 py-1 text-xs font-medium text-forest">
                    <Building2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    Commercial
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-forest group-hover:text-brand transition-colors">
                    Workplace &amp; commercial charging
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Multi-bay AC pedestals and DC charging infrastructure for
                    offices, retail parks, and staff car parks, including
                    Workplace Charging Scheme support.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                    Explore commercial installers
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-xl border border-border bg-tint sm:col-span-6">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/images/commercial-workplace-uk.jpg"
                      alt="Dual-socket commercial EV pedestal chargers installed along a modern UK workplace car park"
                      fill
                      sizes="(max-width: 1024px) 100vw, 35vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </SpotlightCard>

          {/* Tile 2: Home EV Charger Installation (spans 2 cols) */}
          <SpotlightCard className="md:col-span-2">
            <Link
              href="/installers?service=home-ev-charger-installation"
              className="group flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/60 text-forest">
                    <Home className="h-5 w-5 text-brand" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-border bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    7kW Smart AC
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-forest group-hover:text-brand transition-colors">
                  Home EV charger installation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Tethered and untethered 7kW smart chargers for private
                  driveways and garages, complete with EIC certification and DNO
                  notification.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                Browse home installers
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>

          {/* Tile 3: Solar PV & Battery Integration (spans 2 cols) */}
          <SpotlightCard className="md:col-span-2">
            <Link
              href="/installers?service=solar-ev-integration"
              className="group flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-brand">
                    <Sun className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-mint/50 px-2.5 py-0.5 text-[11px] font-medium text-forest">
                    CT-clamp solar
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-forest group-hover:text-brand transition-colors">
                  Solar PV &amp; battery integration
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Smart chargers configured to divert surplus home solar
                  generation and coordinate cleanly with battery inverters.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                Find solar EV specialists
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>

          {/* Tile 4: Landlord & Residential Blocks — warm #FFEDF3 blush editorial counterpoint (spans 2 cols) */}
          <SpotlightCard className="border-blush bg-blush/60 md:col-span-2">
            <Link
              href="/installers?service=landlord-flat-charging"
              className="group flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-forest shadow-xs">
                    <KeyRound className="h-5 w-5 text-brand" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-forest">
                    OZEV grant ready
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-forest group-hover:text-brand transition-colors">
                  Landlord &amp; residential blocks
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  Allocated flat bays, leasehold developments, and rental
                  properties with OZEV-authorised grant processing.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-forest">
                View landlord specialists
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>

          {/* Tile 5: Load Management & Fleet — Obsidian-Teal dark accent tile (spans 2 cols) */}
          <SpotlightCard variant="dark" className="md:col-span-2">
            <Link
              href="/installers?service=load-management-upgrades"
              className="group flex h-full flex-col justify-between p-6 text-white"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-aqua/30 bg-aqua/10 text-aqua">
                    <Gauge className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-mint">
                    <Truck className="h-3 w-3" aria-hidden="true" />
                    Supply &amp; fleet
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-aqua transition-colors">
                  Load management &amp; fleet depots
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Dynamic load balancing, 60A fuse assessments, DNO unlooping
                  coordination, and commercial van depot charging.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-aqua">
                Find supply specialists
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>
        </BentoGrid>
      </div>
    </section>
  );
}
