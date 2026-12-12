import type { Metadata } from "next";
import { getAllCities, searchInstallers } from "@/lib/data/repository";
import type {
  BusinessSegment,
  ChargerBrandSlug,
  ServiceCategorySlug,
} from "@/types/installer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DirectoryFilters } from "@/components/directory/DirectoryFilters";
import { InstallerGrid } from "@/components/directory/InstallerGrid";

interface InstallersPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getSingleParam(
  val: string | string[] | undefined
): string {
  return Array.isArray(val) ? (val[0] ?? "") : (val ?? "");
}

export async function generateMetadata({
  searchParams,
}: InstallersPageProps): Promise<Metadata> {
  const sp = await searchParams;
  const hasFilters = Boolean(
    getSingleParam(sp.q) ||
      getSingleParam(sp.city) ||
      getSingleParam(sp.service) ||
      getSingleParam(sp.brand) ||
      getSingleParam(sp.segment) ||
      getSingleParam(sp.verified) ||
      getSingleParam(sp.sort) ||
      getSingleParam(sp.page)
  );

  return {
    title: "UK EV Charger Installer Directory",
    description:
      "Search and compare UK EV charger installation companies by city, postcode, service type, supported charger brands, and verified electrical certifications.",
    alternates: {
      canonical: "/installers",
    },
    robots: hasFilters
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function InstallersDirectoryPage({
  searchParams,
}: InstallersPageProps) {
  const sp = await searchParams;
  const q = getSingleParam(sp.q);
  const city = getSingleParam(sp.city);
  const service = getSingleParam(sp.service) as ServiceCategorySlug | "";
  const brand = getSingleParam(sp.brand) as ChargerBrandSlug | "";
  const segment = getSingleParam(sp.segment) as BusinessSegment | "";
  const verified = getSingleParam(sp.verified) === "1";
  const sort = (getSingleParam(sp.sort) || "relevance") as
    | "relevance"
    | "verified_first"
    | "recently_updated"
    | "name_asc";
  const page = Math.max(1, Number.parseInt(getSingleParam(sp.page) || "1", 10) || 1);

  const [result, cities] = await Promise.all([
    searchInstallers({
      query: q,
      city,
      service,
      brand,
      segment,
      verifiedOnly: verified,
      sort,
      page,
      pageSize: 9,
    }),
    getAllCities(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Installers", href: "/installers" },
        ]}
      />

      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          UK EV Charger Installer Directory
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Compare local installation companies across the UK by coverage area,
          services, supported charger brands, and transparent verification
          checks.
        </p>
      </header>

      <div className="mt-8 space-y-6">
        <DirectoryFilters
          initial={{
            q,
            city,
            service,
            brand,
            segment,
            verified,
            sort,
          }}
          cities={cities.map((c) => ({ slug: c.slug, name: c.name }))}
          totalResults={result.total}
        />

        <InstallerGrid
          installers={result.items}
          currentPage={result.page}
          totalPages={result.totalPages}
          baseQuery={{
            q: q || undefined,
            city: city || undefined,
            service: service || undefined,
            brand: brand || undefined,
            segment: segment || undefined,
            verified: verified ? "1" : undefined,
            sort: sort !== "relevance" ? sort : undefined,
          }}
        />
      </div>
    </div>
  );
}
