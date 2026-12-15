import type { Metadata } from "next";
import { getInstallersBySlugs } from "@/lib/data/repository";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CompareWorkbench } from "@/components/directory/CompareWorkbench";

interface ComparePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function parseSlugList(raw: string | string[] | undefined): string[] {
  const value = Array.isArray(raw) ? raw.join(",") : (raw ?? "");
  return value
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 3);
}

export async function generateMetadata({
  searchParams,
}: ComparePageProps): Promise<Metadata> {
  const sp = await searchParams;
  const slugs = parseSlugList(sp.installers);
  const hasParams = slugs.length > 0;

  return {
    title: "Compare UK EV Charger Installers Side by Side",
    description:
      "Compare up to 3 UK EV charger installation companies side by side across 4-tier verification checks, NICEIC/NAPIT schemes, Ohme/Hypervolt/zappi compatibility, and postcode coverage.",
    alternates: {
      canonical: "/compare",
    },
    robots: hasParams
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function CompareInstallersPage({
  searchParams,
}: ComparePageProps) {
  const sp = await searchParams;
  const slugs = parseSlugList(sp.installers);
  const initialInstallers =
    slugs.length > 0 ? await getInstallersBySlugs(slugs) : [];

  return (
    <>
      <div className="bg-white pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Installers", href: "/installers" },
              { name: "Compare", href: "/compare" },
            ]}
          />
        </div>
      </div>

      <CompareWorkbench
        initialInstallers={initialInstallers}
        hasUrlParam={slugs.length > 0}
      />
    </>
  );
}
