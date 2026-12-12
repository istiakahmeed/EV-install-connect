import type { InstallerRecord } from "@/types/installer";
import { InstallerCard } from "@/components/directory/InstallerCard";

/**
 * Only renders when actual sponsored listings exist.
 * Sponsored placements are clearly labelled and kept distinct from verification.
 */
export function FeaturedInstallers({
  installers,
}: {
  installers: InstallerRecord[];
}) {
  const sponsored = installers.filter((item) => item.isSponsored);
  if (sponsored.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-forest sm:text-3xl">
              Featured installers
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              Sponsored placements are paid promotions and are visibly labelled.
              Sponsorship does not imply independent certification verification.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sponsored.map((installer) => (
            <InstallerCard key={installer.id} installer={installer} />
          ))}
        </div>
      </div>
    </section>
  );
}
