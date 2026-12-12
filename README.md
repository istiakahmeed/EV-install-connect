# EVInstallConnect

**A UK EV charger installer directory, verification platform, and quote-matching web application built with Next.js 15, React 19, TypeScript, and Tailwind CSS v4.**

EVInstallConnect helps UK homeowners, landlords, and commercial fleet managers discover local electrical contractors by city, postcode area, service category, and supported EV charger brand — with transparent, four-part verification signals and single-form quote matching.

---

## Key Features

### Directory & Discovery
- **Interactive Homepage Explorer (`LiveDirectoryExplorer`)** — Master-detail directory workspace with instant filtering by UK city, customer sector (`residential` / `commercial`), and independently verified electrical schemes, displaying each contractor's DNO region, certifications, supported brands, and postcode coverage.
- **Capsule Search Console (`InstallerSearch`)** — Fast search by UK city, postcode area (e.g. `SW1A`, `M1`, `EH1`), or installation service type with live autocomplete suggestions.
- **UK DNO Postcode Lookup** — Quick postcode prefix switcher on the hero showing the corresponding Distribution Network Operator (DNO) and linking directly into local city directories.
- **Full Filterable Directory (`/installers`)** — Multi-facet search and filtering across city, service category, charger brand, residential/commercial segment, verification status, sorting (`relevance`, `verified_first`, `recently_updated`, `name_asc`), and pagination.
- **Side-by-Side Installer Comparison (`CompareProvider`)** — Persistent comparison tray allowing users to shortlist and compare installers across verification checks, supported brands, services, and coverage areas.

### Interactive Planning & Comparison Tools
- **Installation Planner (`InstallationPlanner`)** — Interactive UK installation estimator helping visitors scope home, solar-integrated, landlord, or commercial setups before requesting quotes.
- **Charger Brand Comparator (`BrandComparator`)** — Side-by-side breakdown of 8 major UK EV charger brands (*Ohme, Hypervolt, myenergi zappi, Pod Point, Easee, Andersen, Zaptec, Rolec*) covering smart-tariff integration, solar PV compatibility, and typical use cases.

### Four-Part Verification Trust Model
Every installer profile separates trust signals into four explicit, auditable checks rather than an opaque star rating:
1. **Company Claimed** — Whether the business has claimed and verified ownership of its listing.
2. **Company Registration Checked** — Whether UK company registration details have been reviewed.
3. **Certification Independently Verified** — Whether electrical scheme memberships (`NICEIC`, `NAPIT`, `ECA`, `SELECT`, `OZEV`, `TrustMark`, `BS 7671`) have been checked against official registers (distinct from self-declared credentials).
4. **Contact Details Confirmed** — Whether business contact channels have been verified.

Sponsored placements (when enabled) are clearly labelled `Sponsored` and never grant or alter verification badges.

### Quote Matching & Installer Onboarding APIs
- **Quote Request Flow (`/request-a-quote` & `POST /api/quotes`)** — Zod-validated enquiry form with UK postcode normalisation, honeypot spam protection, 15-minute in-memory duplicate enquiry guard, and weighted postcode/sector/brand/verification matching against covered installers.
- **Business Registration (`/for-installers` & `POST /api/installers/register`)** — Application workflow for UK electrical contractors to apply for directory inclusion and verification review.
- **Profile Claim Flow (`POST /api/installers/claim`)** — Ownership verification request flow for existing listings.

### SEO, Programmatic City Pages & Editorial Guides
- **Programmatic City Landing Pages (`/ev-charger-installers/[city]`)** — Statically generated (`generateStaticParams`) city hubs covering **London, Manchester, Birmingham, Bristol, Leeds, Edinburgh, and Liverpool**, with indexability gating (`minInstallersForIndex`) to prevent thin pages.
- **UK Editorial Guides (`/guides/[slug]`)** — Five long-form UK EV charging guides covering installation costs, choosing a home charger, installer qualifications, OZEV authorisation, and planning/DNO permissions.
- **Structured Data & Technical SEO** — JSON-LD schemas (`Organization`, `WebSite`, `FAQPage`, `BreadcrumbList`, local installer metadata), dynamic `sitemap.xml`, `robots.txt`, canonical URLs, and permanent legacy redirects (`/directory` -> `/installers`, `/quote` -> `/request-a-quote`, `/resources` -> `/guides`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 15](https://nextjs.org/) (App Router, SSG + Dynamic Routes) |
| UI Runtime | [React 19](https://react.dev/) & [TypeScript 5.8](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`, custom design tokens) |
| Motion | [Framer Motion 12](https://motion.dev/) (with reduced-motion support) |
| Forms & Validation | [React Hook Form 7](https://react-hook-form.com/) + [Zod 3](https://zod.dev/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Package Manager | [pnpm](https://pnpm.io/) |

---

## Architecture & Project Structure

```text
src/
├── app/
│   ├── page.tsx                              # Redesigned editorial homepage
│   ├── layout.tsx                            # Root layout, fonts, CompareProvider, Header/Footer
│   ├── globals.css                           # Tailwind v4 @theme brand tokens & utilities
│   ├── installers/
│   │   ├── page.tsx                          # Full filterable & paginated installer directory
│   │   ├── loading.tsx                       # Directory loading skeleton
│   │   └── [slug]/page.tsx                   # Individual installer dossier & claim modal
│   ├── ev-charger-installers/
│   │   ├── page.tsx                          # UK locations index
│   │   └── [city]/page.tsx                   # Programmatic city hub (SSG)
│   ├── guides/
│   │   ├── page.tsx                          # UK EV charging guides index
│   │   └── [slug]/page.tsx                   # Guide article pages (SSG)
│   ├── request-a-quote/page.tsx              # Multi-field quote matching page
│   ├── for-installers/page.tsx               # Contractor onboarding & registration page
│   ├── about/ | contact/ | privacy/ | terms/ # Trust, editorial & legal pages
│   ├── api/
│   │   ├── quotes/route.ts                   # Quote submission, deduplication & matching
│   │   └── installers/
│   │       ├── register/route.ts             # New business listing application endpoint
│   │       └── claim/route.ts                # Existing profile claim endpoint
│   ├── sitemap.ts                            # Dynamic XML sitemap
│   └── robots.ts                             # Robots configuration
├── components/
│   ├── home/                                 # Hero, LiveDirectoryExplorer, Planner, BrandComparator, FAQ
│   ├── directory/                            # InstallerCard, Filters, Grid, CompareProvider, Badges
│   ├── installer/                            # BusinessHeader & profile detail sections
│   ├── forms/                                # QuoteRequest, BusinessRegistration & Claim forms
│   ├── layout/                               # Header, Footer, MobileNavigation, DemoNotice
│   ├── seo/                                  # JsonLd & Breadcrumbs
│   └── ui/                                   # Reusable primitives (Button, Input, Select, Modal, etc.)
├── config/
│   └── site.ts                               # Brand metadata, navigation links & demo mode flag
├── lib/
│   ├── data/
│   │   ├── repository.ts                     # Decoupled data-access & quote-matching layer
│   │   ├── installers.ts                     # 15 structured UK demonstration installer records
│   │   ├── locations.ts                      # 7 UK city hubs with DNO & postcode metadata
│   │   ├── catalog.ts                        # 6 service categories & 8 EV charger brands
│   │   └── guides.ts                         # 5 UK editorial guides
│   ├── seo/jsonld.ts                         # Structured data builders
│   ├── utils/                                # UK postcode normalisation & className helpers
│   └── validation/forms.ts                   # Shared client/server Zod schemas
└── types/                                    # Domain types (installer, location, guide)
```

### Decoupled Data Layer (Production Readiness)

All pages and API handlers read through [`src/lib/data/repository.ts`](src/lib/data/repository.ts) rather than importing seed data directly. In demonstration mode (`siteConfig.isDemoMode = true`), the repository serves 15 clearly labelled UK demonstration installer records across 7 cities and logs quote/registration requests without dispatching personal data.

To connect a production backend (e.g. PostgreSQL, Drizzle/Prisma, or Payload CMS), swap the implementations inside `src/lib/data/repository.ts` and the three route handlers under `src/app/api/` without changing page or UI component contracts.

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (recommended `22 LTS`)
- **pnpm** `9+` (`corepack enable` or `npm i -g pnpm`)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/khalidumar29/EV-install-connect.git
cd EV-install-connect

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js development server on `localhost:3000` |
| `pnpm build` | Builds the production bundle and prerenders static routes |
| `pnpm start` | Serves the production build |
| `pnpm typecheck` | Runs strict TypeScript type checking (`tsc --noEmit`) |
| `pnpm lint` | Runs ESLint with Next.js Core Web Vitals rules |

---

## Design System

The interface uses an editorial light-first visual language defined via Tailwind CSS v4 tokens in [`src/app/globals.css`](src/app/globals.css):

- **Primary Teal:** `#0ABAB5` (`--color-teal`) & `#56DFCF` (`--color-aqua`)
- **Soft Accent Surfaces:** `#ADEED9` (`--color-mint`) & `#FFEDF3` (`--color-blush`)
- **Grounding Darks:** `#051919` (`--color-obsidian`) & `#072E2D` (`--color-forest`)
- **Canvas & Surfaces:** `#FAFDFC` (`--color-canvas`) & `#FFFFFF` (`--color-surface`)
- **Accessibility:** Keyboard-accessible controls, visible `:focus-visible` outlines, ARIA tab/listbox semantics, and `prefers-reduced-motion` support.

---

## Demonstration Mode Notice

This repository ships with `isDemoMode: true` in [`src/config/site.ts`](src/config/site.ts). Installer records are fictional demonstration listings used to showcase verification states, postcode coverage, DNO mapping, and quote-matching logic. No external emails or personal data dispatches occur in demo mode.
