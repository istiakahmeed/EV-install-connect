export const siteConfig = {
  name: "EVInstallConnect",
  domain: "https://evinstallconnect.com",
  tagline: "Find Trusted EV Charger Installers Near You",
  description:
    "Discover local UK EV charger installation companies, compare their services and verified qualifications, and request installation quotes for your home or business.",
  country: "United Kingdom",
  locale: "en_GB",
  contactEmail: "hello@evinstallconnect.com",
  editorialEmail: "editorial@evinstallconnect.com",
  isDemoMode: true,
  navigation: {
    primary: [
      { label: "Find installers", href: "/installers" },
      { label: "Locations", href: "/ev-charger-installers" },
      { label: "Guides", href: "/guides" },
      { label: "For installers", href: "/for-installers" },
    ],
    footerDirectory: [
      { label: "Browse all installers", href: "/installers" },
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
      { label: "Admin console", href: "/admin" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
} as const;
