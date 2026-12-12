import Link from "next/link";
import { Zap } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-obsidian text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-aqua text-obsidian">
                <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight">
                EVInstallConnect
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              An independent UK directory connecting homeowners, landlords, and
              commercial property managers with qualified EV charger
              installation companies.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-mint/70">
              EVInstallConnect does not sell or install charging equipment
              directly. Installation work is contracted directly with the
              installer you choose.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-mint">Directory</h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.footerDirectory.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 hover:text-aqua transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-mint">
              Guides &amp; standards
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.footerResources.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 hover:text-aqua transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-mint">Platform</h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navigation.footerCompany.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/75 hover:text-aqua transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. Built for the United Kingdom EV
            charging market.
          </p>
          <p>
            Enquiries:{" "}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="text-aqua underline underline-offset-2 hover:text-mint"
            >
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
