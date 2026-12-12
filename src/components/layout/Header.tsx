import Link from "next/link";
import { Zap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-forest hover:opacity-90 transition-opacity"
          aria-label="EVInstallConnect home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-obsidian text-aqua">
            <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
          <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-forest">
            EVInstallConnect
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navigation.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/75 transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/for-installers#register"
            className="text-sm font-medium text-muted transition-colors hover:text-forest"
          >
            List your business
          </Link>
          <ButtonLink href="/request-a-quote" variant="primary" size="sm">
            Request a quote
          </ButtonLink>
        </div>

        <MobileNavigation />
      </div>
    </header>
  );
}
