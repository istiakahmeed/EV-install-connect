import Link from "next/link";
import type { InstallerRecord } from "@/types/installer";
import { InstallerCard } from "@/components/directory/InstallerCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";

interface InstallerGridProps {
  installers: InstallerRecord[];
  currentPage: number;
  totalPages: number;
  baseQuery: Record<string, string | undefined>;
}

function buildPageHref(
  baseQuery: Record<string, string | undefined>,
  page: number
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(baseQuery)) {
    if (v) params.set(k, v);
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/installers?${qs}` : "/installers";
}

export function InstallerGrid({
  installers,
  currentPage,
  totalPages,
  baseQuery,
}: InstallerGridProps) {
  if (installers.length === 0) {
    return (
      <EmptyState
        title="No matching UK contractors found"
        description="Try widening your postcode or city filter, or request quotes directly so we can check coverage in your area."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="/installers" variant="outline" size="sm">
              Reset filters
            </ButtonLink>
            <ButtonLink href="/request-a-quote" variant="secondary" size="sm">
              Request free quotes
            </ButtonLink>
          </div>
        }
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {installers.map((installer) => (
          <InstallerCard key={installer.id} installer={installer} />
        ))}
      </div>

      {totalPages > 1 ? (
        <nav
          aria-label="Directory pagination"
          className="flex items-center justify-between border-t border-border pt-6"
        >
          <p className="text-xs font-bold text-obsidian tabular-nums">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            {currentPage > 1 ? (
              <Link
                href={buildPageHref(baseQuery, currentPage - 1)}
                className="inline-flex h-10 items-center rounded-full border border-border-strong bg-white px-4 text-xs font-bold text-obsidian transition-colors hover:border-obsidian"
              >
                Previous
              </Link>
            ) : (
              <span className="inline-flex h-10 items-center rounded-full border border-border bg-canvas px-4 text-xs font-semibold text-muted/60">
                Previous
              </span>
            )}
            {currentPage < totalPages ? (
              <Link
                href={buildPageHref(baseQuery, currentPage + 1)}
                className="inline-flex h-10 items-center rounded-full bg-obsidian px-5 text-xs font-bold text-white transition-colors hover:bg-forest"
              >
                Next page
              </Link>
            ) : (
              <span className="inline-flex h-10 items-center rounded-full border border-border bg-canvas px-4 text-xs font-semibold text-muted/60">
                Next page
              </span>
            )}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
