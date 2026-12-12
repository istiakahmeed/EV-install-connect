import { siteConfig } from "@/config/site";

export function DemoNotice() {
  if (!siteConfig.isDemoMode) return null;

  return (
    <div
      role="region"
      aria-label="Demonstration data notice"
      className="border-b border-border bg-blush/75 text-forest"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
        <p className="truncate">
          <span className="font-semibold">Preview environment</span>
          <span className="mx-2 text-forest/35" aria-hidden="true">|</span>
          <span className="text-forest/80">
            Installer listings are clearly labelled demonstration records. No real companies or ratings are fabricated.
          </span>
        </p>
      </div>
    </div>
  );
}
