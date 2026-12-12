<div align="center">

# ⚡ EVInstallConnect

### Find Trusted UK EV Charger Installers Near You

*A UK EV charger installer directory, transparent four-tier verification platform, and postcode quote-matching web application.*

<p>
  <img src="https://img.shields.io/badge/Next.js-15-051919?style=for-the-badge&logo=next.js&logoColor=56DFCF" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-072E2D?style=for-the-badge&logo=react&logoColor=56DFCF" alt="React 19" />
  <img src="https://img.shields.io/badge/Prisma-7-051919?style=for-the-badge&logo=prisma&logoColor=56DFCF" alt="Prisma 7" />
  <img src="https://img.shields.io/badge/SQLite_%2F_Cloudflare_D1-0ABAB5?style=for-the-badge&logo=cloudflare&logoColor=FFFFFF" alt="SQLite / Cloudflare D1" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-088F8B?style=for-the-badge&logo=typescript&logoColor=FFFFFF" alt="TypeScript 5.8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-072E2D?style=for-the-badge&logo=tailwindcss&logoColor=ADEED9" alt="Tailwind CSS v4" />
</p>

<br />

<img src="./docs/screenshots/homepage-hero.png" alt="EVInstallConnect Homepage Hero with UK DNO Lookup and Capsule Search" width="100%" />

</div>

---

## Visual Tour

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Live UK Installer Explorer</strong><br />
      <sub>Filter by city, residential/commercial sector, and verified schemes to inspect each contractor's DNO region, electrical credentials, and postcode coverage inline.</sub>
      <br /><br />
      <img src="./docs/screenshots/live-explorer.png" alt="Live UK Installer Explorer master-detail workspace" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>UK Charger Brand Comparator</strong><br />
      <sub>Compare 8 major UK EV charge point brands (Ohme, Hypervolt, myenergi zappi, Pod Point, Easee, Andersen, Zaptec, Rolec) by smart-tariff and solar compatibility.</sub>
      <br /><br />
      <img src="./docs/screenshots/brand-comparator.png" alt="UK EV Charger Brand Comparator" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Full Multi-Facet Directory</strong><br />
      <sub>Search by UK postcode area, filter across services, brands, customer segments, and verified credentials, and shortlist installers for side-by-side comparison.</sub>
      <br /><br />
      <img src="./docs/screenshots/directory.png" alt="Full UK EV Charger Installer Directory" width="100%" />
    </td>
    <td width="50%" valign="top">
      <strong>Installer Profile Dossier</strong><br />
      <sub>Dedicated contractor profiles surfacing independently verified electrical schemes, coverage postcodes, service breakdown, and direct quote/compare actions.</sub>
      <br /><br />
      <img src="./docs/screenshots/installer-profile.png" alt="Individual EV Installer Profile Page" width="100%" />
    </td>
  </tr>
</table>

<details>
  <summary><strong>Preview: Operations &amp; Verification Console (/admin) &amp; Quote Flow</strong></summary>
  <br />
  <img src="./docs/screenshots/admin-console.png" alt="EVInstallConnect Admin Operations and Verification Console backed by Prisma SQLite and Cloudflare D1" width="100%" />
  <br /><br />
  <img src="./docs/screenshots/quote-request.png" alt="Multi-step EV charger quote request form" width="100%" />
</details>

---

## System Architecture

All pages and API route handlers read and write through **Prisma 7** (`src/lib/db/prisma.ts`) behind a decoupled repository boundary (`src/lib/data/repository.ts`). The client automatically targets **local SQLite** (`@prisma/adapter-better-sqlite3`) during local development and **Cloudflare D1** (`@prisma/adapter-d1`) in Cloudflare Workers or D1 HTTP mode.

```mermaid
flowchart LR
    subgraph UI["Next.js 15 App Router"]
        Home["Homepage & Interactive Tools"]
        Dir["Directory & City Hubs (SSG)"]
        Profile["Installer Profiles & Guides"]
        Forms["Quote, Register & Claim Forms"]
        Admin["/admin Operations Console"]
    end

    subgraph API["Route Handlers + Zod Validation"]
        QApi["POST /api/quotes"]
        RApi["POST /api/installers/register"]
        CApi["POST /api/installers/claim"]
        AdminApi["GET/PATCH /api/admin/*"]
    end

    subgraph Data["Prisma 7 Dual-Runtime Layer"]
        Repo["repository.ts + getPrisma()"]
        SQLite["Local SQLite (prisma/dev.db)"]
        D1["Cloudflare D1 (@prisma/adapter-d1)"]
    end

    Home --> Repo
    Dir --> Repo
    Profile --> Repo
    Forms --> QApi
    Forms --> RApi
    Forms --> CApi
    Admin --> AdminApi
    QApi --> Repo
    RApi --> Repo
    CApi --> Repo
    AdminApi --> Repo
    Repo --> SQLite
    Repo -. "Cloudflare Workers / D1 HTTP" .-> D1
```

---

## Quote Matching & Four-Tier Verification Flow

```mermaid
flowchart TD
    A["Visitor submits Quote Request"] --> B["Zod Schema Validation + Honeypot Check"]
    B --> C["UK Postcode Normalisation"]
    C --> D{"Duplicate within 15 mins?"}
    D -- Yes --> E["409 Duplicate Enquiry Guard"]
    D -- No --> F["Weighted Installer Scoring"]
    F --> G["+100 Preferred Installer | +20 Postcode Match | +10 Sector | +8 Brand | +5 Verified Scheme"]
    G --> H["Top 3 Matched Local Installers + Reference ID"]
```

### Four-Part Verification Trust Model

Every installer profile separates trust signals into four explicit, auditable checks rather than opaque star ratings:

| Check | Status Signal | What It Verifies |
| --- | --- | --- |
| **1. Company Claimed** | `companyClaimed` | Whether the electrical contractor has claimed and verified ownership of the listing |
| **2. Registration Checked** | `companyRegistrationChecked` | Whether UK company registration details have been reviewed |
| **3. Scheme Verified** | `certificationIndependentlyVerified` | Whether `NICEIC`, `NAPIT`, `ECA`, `SELECT`, `OZEV`, `TrustMark`, or `BS 7671` memberships were checked against official registers |
| **4. Contact Confirmed** | `contactDetailsConfirmed` | Whether direct business contact channels have been verified |

> **Editorial Integrity:** Sponsored placements (when active) are visibly labelled `Sponsored` and never grant or alter independent verification badges.

---

## Key Features

- **Interactive Homepage Explorer (`LiveDirectoryExplorer`)** — Master-detail workspace filtering UK contractors by city, residential/commercial sector, and verified schemes with live DNO region and postcode display.
- **UK DNO Postcode Lookup & Capsule Search** — Instant postcode prefix preview (`SW1A`, `M1`, `B1`, `EH1`, `BS8`) showing the local Distribution Network Operator alongside autocomplete search.
- **Side-by-Side Comparison (`CompareProvider`)** — Persistent comparison drawer to shortlist and evaluate installers across credentials, brands, and coverage areas.
- **Installation Planner & Brand Comparator** — Interactive tools to scope domestic, solar PV, landlord, or commercial installations and compare 8 UK charge point manufacturers.
- **Programmatic City Hubs (`/ev-charger-installers/[city]`)** — Statically generated hubs for **London, Manchester, Birmingham, Bristol, Leeds, Edinburgh, and Liverpool** with indexability thresholds (`minInstallersForIndex`).
- **Technical SEO & UK Guides (`/guides/[slug]`)** — Five UK EV charging guides, JSON-LD structured data (`Organization`, `WebSite`, `FAQPage`, `BreadcrumbList`), dynamic `sitemap.xml`, `robots.txt`, and permanent legacy redirects.

---

## Brand Palette & Design System

Defined via Tailwind CSS v4 `@theme` tokens in [`src/app/globals.css`](src/app/globals.css) with accessible `:focus-visible` outlines, tabular numerals, and `prefers-reduced-motion` support:

| Token | Swatch | Hex | Usage |
| --- | --- | --- | --- |
| `--color-teal` | ![#0ABAB5](https://img.shields.io/badge/-%230ABAB5-0ABAB5?style=flat-square) | `#0ABAB5` | Primary actions, active accents, focus rings |
| `--color-aqua` | ![#56DFCF](https://img.shields.io/badge/-%2356DFCF-56DFCF?style=flat-square) | `#56DFCF` | Dark-surface highlights, badges, icons |
| `--color-mint` | ![#ADEED9](https://img.shields.io/badge/-%23ADEED9-ADEED9?style=flat-square) | `#ADEED9` | Verified pills, DNO lookup card, soft highlights |
| `--color-blush` | ![#FFEDF3](https://img.shields.io/badge/-%23FFEDF3-FFEDF3?style=flat-square) | `#FFEDF3` | Verification promise card, pending-check accents |
| `--color-obsidian` | ![#051919](https://img.shields.io/badge/-%23051919-051919?style=flat-square) | `#051919` | Primary typography, dossier headers, dark cards |
| `--color-canvas` | ![#FAFDFC](https://img.shields.io/badge/-%23FAFDFC-FAFDFC?style=flat-square) | `#FAFDFC` | Light architectural page canvas |

---

## Project Structure

```text
src/
├── app/
│   ├── page.tsx                              # Editorial homepage & interactive modules
│   ├── layout.tsx                            # Root layout, fonts, CompareProvider, Header/Footer
│   ├── globals.css                           # Tailwind v4 @theme palette & grid utilities
│   ├── installers/                           # Full filterable directory + individual [slug] dossiers
│   ├── ev-charger-installers/                # UK locations index + SSG [city] hubs
│   ├── guides/                               # UK EV charging guides index + SSG [slug] articles
│   ├── request-a-quote/                      # Multi-step postcode quote matching page
│   ├── for-installers/                       # Contractor registration & verification onboarding
│   ├── about/ | contact/ | privacy/ | terms/ # Trust, editorial & legal pages
│   └── api/
│       ├── quotes/route.ts                   # Quote validation, deduplication & matching
│       └── installers/{register,claim}/      # Business onboarding & ownership claim endpoints
├── components/
│   ├── home/                                 # Hero, LiveDirectoryExplorer, Planner, BrandComparator, FAQ
│   ├── directory/                            # InstallerCard, Filters, Grid, CompareProvider, Badges
│   ├── installer/                            # BusinessHeader & dossier sections
│   ├── forms/                                # QuoteRequest, BusinessRegistration & Claim forms
│   ├── layout/                               # Header, Footer, MobileNavigation, DemoNotice
│   ├── seo/                                  # JsonLd & Breadcrumbs
│   └── ui/                                   # Button, Input, Select, Modal, Skeleton, SpotlightCard
├── config/site.ts                            # Brand config, navigation & demo mode flag
├── lib/
│   ├── data/                                 # repository.ts, installers, locations, catalog, guides
│   ├── seo/jsonld.ts                         # Structured data generators
│   ├── utils/                                # UK postcode normalisation & className helpers
│   └── validation/forms.ts                   # Shared client/server Zod schemas
└── types/                                    # Domain types (installer, location, guide)
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (recommended `22 LTS`)
- **pnpm** `9+` (`corepack enable` or `npm i -g pnpm`)

### Run Locally (Prisma + SQLite)

```bash
# 1. Clone the repository
git clone https://github.com/khalidumar29/EV-install-connect.git
cd EV-install-connect

# 2. Configure local environment
cp .env.example .env

# 3. Install dependencies, run Prisma migration & seed SQLite
pnpm install
pnpm db:migrate
pnpm db:seed

# 4. Start the development server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) for the main directory and [http://localhost:3000/admin](http://localhost:3000/admin) for the Operations & Verification Console.

### Cloudflare D1 & Workers Setup

`cloudflare.config.ts` declares the `DB` D1 binding, `nodejs_compat`, and Workers Logs + Traces observability. Prisma migrations under `prisma/migrations/*/migration.sql` apply directly to Cloudflare D1:

```bash
# Export portable SQLite/D1 seed SQL
pnpm db:d1:export-seed

# Apply Prisma migrations to local Cloudflare D1 simulation
pnpm db:d1:migrate:local

# Apply Prisma migrations to a remote Cloudflare D1 database (set CLOUDFLARE_D1_DATABASE_ID)
pnpm db:d1:migrate:remote
```

### Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js development server on `localhost:3000` |
| `pnpm build` | Runs `prisma generate` and builds the production bundle |
| `pnpm start` | Serves the production build |
| `pnpm typecheck` | Runs strict TypeScript type checking (`tsc --noEmit`) |
| `pnpm lint` | Runs ESLint with Next.js Core Web Vitals rules |
| `pnpm db:migrate` | Runs Prisma SQLite migrations locally (`prisma/dev.db`) |
| `pnpm db:seed` | Seeds 7 UK cities, 15 installers, and 21 certifications |
| `pnpm db:studio` | Opens Prisma Studio to inspect SQLite records |
| `pnpm db:d1:export-seed` | Generates `prisma/seed.sql` for Cloudflare D1 |
| `pnpm db:d1:migrate:local` | Applies Prisma SQL migrations to local Cloudflare D1 simulation |
| `pnpm db:d1:migrate:remote` | Applies Prisma SQL migrations to remote Cloudflare D1 |

---

## Demonstration Mode Notice

This repository ships with `isDemoMode: true` in [`src/config/site.ts`](src/config/site.ts). Installer profiles are clearly labelled fictional demonstration records illustrating verification states, DNO lookup, postcode coverage, and quote-matching logic. No external emails or personal data dispatches occur in demo mode.
