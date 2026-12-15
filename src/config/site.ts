const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://evinstallconnect.com";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export const siteConfig = {
  name: "EVInstallConnect",
  domain: rawSiteUrl,
  tagline: "Find Trusted EV Charger Installers Near You",
  description:
    "Discover local UK EV charger installation companies, compare their services and verified qualifications, and request installation quotes for your home or business.",
  country: "United Kingdom",
  locale: "en_GB",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "support@evinstallconnect.com",
  editorialEmail:
    process.env.NEXT_PUBLIC_EDITORIAL_EMAIL?.trim() ||
    "support@evinstallconnect.com",
  isDemoMode,
  navigation: {
    primary: [
      { label: "Find installers", href: "/installers" },
      { label: "Locations", href: "/ev-charger-installers" },
      { label: "Guides", href: "/guides" },
      { label: "For installers", href: "/for-installers" },
    ],
    footerDirectory: [
      { label: "Browse all installers", href: "/installers" },
      { label: "Compare installers side by side", href: "/compare" },
      { label: "London installers", href: "/ev-charger-installers/london" },
      { label: "Manchester installers", href: "/ev-charger-installers/manchester" },
      { label: "Birmingham installers", href: "/ev-charger-installers/birmingham" },
      { label: "Bristol installers", href: "/ev-charger-installers/bristol" },
      { label: "Leeds installers", href: "/ev-charger-installers/leeds" },
      { label: "Edinburgh installers", href: "/ev-charger-installers/edinburgh" },
    ],
    footerResources: [
      { label: "All guides", href: "/guides" },
      {
        label: "EV charger installation costs",
        href: "/guides/ev-charger-installation-cost-uk",
      },
      {
        label: "How to choose a home EV charger",
        href: "/guides/how-to-choose-a-home-ev-charger",
      },
      {
        label: "Installer qualifications explained",
        href: "/guides/ev-charger-installer-qualifications-uk",
      },
      {
        label: "What is OZEV authorisation?",
        href: "/guides/what-is-ozev-authorisation",
      },
      {
        label: "Permissions and regulations",
        href: "/guides/do-you-need-permission-to-install-an-ev-charger",
      },
    ],
    footerCompany: [
      { label: "About EVInstallConnect", href: "/about" },
      { label: "For installers", href: "/for-installers" },
      { label: "Request a quote", href: "/request-a-quote" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
} as const;
