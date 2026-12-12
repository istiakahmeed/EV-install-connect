import type { ChargerBrandSlug, ServiceCategorySlug } from "@/types/installer";

export interface ServiceCategoryInfo {
  slug: ServiceCategorySlug;
  name: string;
  shortName: string;
  description: string;
  segment: "residential" | "commercial" | "both";
}

export interface ChargerBrandInfo {
  slug: ChargerBrandSlug;
  name: string;
  origin: string;
  summary: string;
  typicalUse: string;
}

export const SERVICE_CATEGORIES: ServiceCategoryInfo[] = [
  {
    slug: "home-ev-charger-installation",
    name: "Home EV charger installation",
    shortName: "Home installation",
    description:
      "7kW smart charge points installed at houses with off-street parking, including earthing protection and DNO notification.",
    segment: "residential",
  },
  {
    slug: "workplace-commercial-charging",
    name: "Workplace & commercial charging",
    shortName: "Workplace & commercial",
    description:
      "Multi-bay AC and DC charging infrastructure for offices, retail car parks, hospitality venues, and staff parking.",
    segment: "commercial",
  },
  {
    slug: "solar-ev-integration",
    name: "Solar PV & battery EV integration",
    shortName: "Solar integration",
    description:
      "Smart chargers configured with CT clamps to divert surplus solar generation and integrate with home battery systems.",
    segment: "residential",
  },
  {
    slug: "landlord-flat-charging",
    name: "Landlord & residential block charging",
    shortName: "Landlord & flats",
    description:
      "Shared residential bays, leasehold properties, and rental homes, including OZEV grant-eligible landlord installations.",
    segment: "both",
  },
  {
    slug: "load-management-upgrades",
    name: "Load management & supply upgrades",
    shortName: "Load management",
    description:
      "Dynamic load balancing, CT-clamp curtailment, main fuse assessments, and DNO unlooping coordination.",
    segment: "both",
  },
  {
    slug: "fleet-depot-charging",
    name: "Fleet & depot electrification",
    shortName: "Fleet & depot",
    description:
      "High-uptime depot charging, back-office billing integration, and scheduled overnight charging for commercial vans.",
    segment: "commercial",
  },
];

export const CHARGER_BRANDS: ChargerBrandInfo[] = [
  {
    slug: "ohme",
    name: "Ohme",
    origin: "UK",
    summary:
      "Dynamic smart-tariff integration with major UK electricity suppliers including Intelligent Octopus Go and OVO Charge Anytime.",
    typicalUse: "Home smart-tariff charging",
  },
  {
    slug: "hypervolt",
    name: "Hypervolt",
    origin: "UK",
    summary:
      "UK-manufactured tethered home chargers known for build quality, built-in PEN fault protection, and solar compatibility.",
    typicalUse: "Home & solar-ready driveways",
  },
  {
    slug: "myenergi-zappi",
    name: "myenergi zappi",
    origin: "UK",
    summary:
      "Designed in Lincolnshire with native eco-charging modes that divert surplus solar PV or micro-generation directly to your car.",
    typicalUse: "Solar PV & battery homes",
  },
  {
    slug: "pod-point",
    name: "Pod Point",
    origin: "UK",
    summary:
      "Widely deployed residential and commercial charge points across the UK with straightforward app scheduling.",
    typicalUse: "Home & workplace bays",
  },
  {
    slug: "easee",
    name: "Easee",
    origin: "Norway",
    summary:
      "Compact, scalable smart chargers supporting multi-unit load balancing for residential blocks and workplaces.",
    typicalUse: "Flats & multi-bay commercial",
  },
  {
    slug: "andersen",
    name: "Andersen",
    origin: "UK",
    summary:
      "Architectural home chargers with concealed cables and customisable fascia finishes for front-facing properties.",
    typicalUse: "Design-led residential homes",
  },
  {
    slug: "zaptec",
    name: "Zaptec",
    origin: "Norway",
    summary:
      "High-density AC charging systems engineered for apartment car parks, commercial fleets, and multi-charger load sharing.",
    typicalUse: "Commercial & residential blocks",
  },
  {
    slug: "rolec",
    name: "Rolec",
    origin: "UK",
    summary:
      "Long-established UK manufacturer supplying residential wallboxes, commercial pedestals, and fleet charging hardware.",
    typicalUse: "Workplace, fleet & domestic",
  },
];

export function getServiceBySlug(slug: string): ServiceCategoryInfo | undefined {
  return SERVICE_CATEGORIES.find((s) => s.slug === slug);
}

export function getBrandBySlug(slug: string): ChargerBrandInfo | undefined {
  return CHARGER_BRANDS.find((b) => b.slug === slug);
}
