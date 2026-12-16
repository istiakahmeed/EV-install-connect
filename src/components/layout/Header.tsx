import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandWordmark } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { HeaderComparePill } from "@/components/layout/HeaderComparePill";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center hover:opacity-90 transition-opacity"
          aria-label="EVInstallConnect home"
        >
          <BrandWordmark />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {siteConfig.navigation.primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-ink/75 transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <HeaderComparePill />
          <Link
            href="/for-installers#register"
            className="whitespace-nowrap text-sm font-medium text-muted transition-colors hover:text-forest"
          >
            List your business
          </Link>
          <ButtonLink href="/request-a-quote" variant="primary" size="sm">
            Request a quote
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <HeaderComparePill />
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
