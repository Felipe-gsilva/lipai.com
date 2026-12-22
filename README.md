# LIPAI | Interdisciplinary Image Processing & Analysis Lab

Official web portal for **LIPAI** (*Laboratório Interdisciplinar de Processamento e Análise de Imagens*), a multi-institutional research laboratory uniting researchers from UNIFESP, USP, UNESP, UFU, IFTM, and IFSP in computer vision, medical image computing, artificial intelligence, and machine learning.

Built as a static, responsive Single Page Application (SPA) with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, and **React Router v7** (`HashRouter`), following the **Atomic Design** pattern and the architectural minimalism documented in [DESIGN.md](./DESIGN.md).

---

## Architecture & Directory Structure

```text
src/
├── components/
│   ├── atoms/          # Badge, Button, Icon, Logo, MemberAvatar, ScrollReveal
│   ├── molecules/      # MissionCard, Pagination, PublicationItem, TeamCard, TeamPrismCluster, UpdateCard
│   ├── organisms/      # Sidebar, HeroSection, MissionSection, UpdatesSection, RecentPublicationsSection,
│   │                   # UniversitiesBar, FunderBar, Footer
│   ├── templates/      # PageLayout (unified header, integrated bottom-border sub-tabs, optional textured canvas)
│   └── pages/          # HomePage, AboutPage, PeoplePage, PersonPage, PublicationsPage, ProjectsPage,
│                       # TeachingPage, MediaPage, ContactPage
└── data/               # Modular static data stores re-exported through database.ts
    ├── database.ts
    ├── labInfo.ts, mission.ts, updates.ts
    ├── team.ts, people.ts (slugs, portrait fallback, cross-references), researchLines.ts, activeProjects.ts, repository.ts
    ├── publications.ts, courses.ts, news.ts, awards.ts, openings.ts
    └── universities.ts, funders.ts
```

* **Atoms (`src/components/atoms/`)**:
  * `Badge.tsx`: Sharp `0px` category metadata tags (`Publication`, `Event`, `Opportunity`, `Repository`, `Dataset`, `Code`, member levels).
  * `Button.tsx`: Flat solid and `1px`-bordered action buttons (`primary`, `secondary`, `tertiary`, `accent`, `outline`, `ghost`).
  * `Icon.tsx`: Custom inline SVG icon library (`lucide`-style stroke paths).
  * `Logo.tsx`: LIPAI mark (`/lipai_01_preto 1.svg` with `dark:invert`, or `/lipai_01_cor.png`).
  * `MemberAvatar.tsx`: Member portrait with a runtime fallback chain built from the profiles each member provides — explicit `imageUrl` → Lattes CV photo → GitHub avatar → Google Scholar photo → typographic monogram (ORCID and LinkedIn expose no hot-linkable photo). Sources are tried in order and skipped on load error.
  * `ScrollReveal.tsx`: Lightweight `IntersectionObserver` reveal (`duration-300`, `prefers-reduced-motion` aware).
* **Molecules (`src/components/molecules/`)**:
  * `MissionCard.tsx`: Flat `1px`-bordered mission pillars.
  * `PublicationItem.tsx`: Compact editorial citation row with direct link, resource tags (GitHub/Zenodo), award metrics, and one-click **BibTeX** copy.
  * `TeamCard.tsx`: Left-aligned member card with a compact header portrait (or typographic monogram when no photo resolves), a link to the member profile, clickable institutional affiliation (`institutionUrl`), and academic links (GitHub, LinkedIn, Lattes, Google Scholar, Email).
  * `TeamPrismCluster.tsx`: Overlapping circular member avatars/monograms in the Hero with hover tooltips.
  * `UpdateCard.tsx`: Direct-linked news/highlight showcase cards.
  * `Pagination.tsx`: Flat square page controls.
* **Organisms (`src/components/organisms/`)**:
  * `Sidebar.tsx`: Fixed `80px` (`w-20`) desktop left rail that smoothly expands on hover/focus (`240px`, `w-60`) while keeping the logo, nav icons, and bottom theme toggle permanently anchored; includes a sticky top bar and slide-in drawer on mobile (`< lg`).
  * `HeroSection.tsx`, `MissionSection.tsx`, `UpdatesSection.tsx`, `RecentPublicationsSection.tsx`: Modular Home page bands.
  * `UniversitiesBar.tsx` & `FunderBar.tsx`: Partner university and funding agency grids with dark-mode monochrome inversion (`dark:brightness-0 dark:invert`).
  * `Footer.tsx`: Single-row footer with copyright, lab contact email, partner university marks, and funder marks.
* **Templates (`src/components/templates/`)**:
  * `PageLayout.tsx`: Shared `max-w-[1680px]` layout rail with solid header banner, bottom-underlined `subTabs`, and `textured` prop to enable the full-bleed prism-triangle canvas on catalog/showcase pages.

---

## Routing System

Client-side routing uses `<HashRouter>` in `src/main.tsx` for static hosting compatibility:

* **Home**: `/` (`HeroSection` → `MissionSection` → `UpdatesSection` → `RecentPublicationsSection`)
* **About**: `/about`
* **People**: `/people/professors`, `/people/students` (grouped by `PhD Students`, `MSc Students`, `Undergraduate Students`), `/people/partnerships`
* **Person profile**: `/people/:section/:slug` (e.g. `/people/professors/leandro-alves-neves`) — portrait, contact links, extended description (`about`, falling back to `bio`), research interests (`interests`), and the projects and publications automatically matched to the member. The slug is derived from the member's name.
* **Publications**: `/publications`, `/publications/journals`, `/publications/conferences`, `/publications/talks` (supports URL query params `?q=`, `?year=`, `?type=`, `?code=1`, `?page=`)
* **Projects**: `/projects`, `/projects/repository` (Code & Datasets), `/projects/lines`
* **Teaching**: `/teaching` (courses with Google Drive slides and Eduplay video links)
* **Media**: `/media/news`, `/media/gallery`, `/media/awards`
* **Contact & Join Us**: `/contact`
* **Legacy Redirects**: `/about-us/*`, `/research/*`, `/news/*`, `/join-us/*` automatically redirect to their current routes.

---

## Design System & UX Highlights

See [DESIGN.md](./DESIGN.md) for the full visual specification:

* **Achromatic Light & Obsidian Dark Mode**: Pure `#000000` / `#0A0A0B` / `#111113` dark surfaces (`#FAFAFA` / `#F4F4F5` / `#FFFFFF` in light mode), initialized synchronously in `index.html` from `localStorage` (`lipai-theme`) to prevent light-mode flash (FOUC) on reload.
* **Prism-Triangle Matrix (`.bg-prism-grid`)**: A `20px × 20px` repeating micro-triangle SVG pattern applied full-bleed across `Home > UpdatesSection` and catalog/card pages (`People`, `Publications`, `Projects`, `Teaching`, `Media`), contrasted with opaque `1px`-bordered cards and kept off headers, prose, and forms.
* **Sharp `0px` Geometry**: Zero border-radius across cards, buttons, badges, inputs, tabs, and scrollbars (with the sole intentional exception of the circular hero avatars in `TeamPrismCluster`).
* **Publications Power Features**: URL-synced search/year/type filters, **With Code / Dataset** toggle, `divide-y` editorial rows, and one-click **BibTeX** clipboard copy.
* **Contact & Open Positions**: Displays `openingsData` research tracks, recommended coursework (`labInfo.recommendedCourses`), and an inquiry composer that launches a pre-filled `mailto:` draft with a copy-to-clipboard fallback.

---

## Getting Started

Requires **Node.js** (v18+ recommended) and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server (http://localhost:5173)
npm run dev

# 3. Type-check and build static production bundle (dist/)
npm run build

# 4. Preview production build locally
npm run preview

# 5. Run ESLint
npm run lint
```

---

## Data Scrapers & Maintenance Scripts

The `scripts/` directory contains Node.js utilities used to scrape and synchronize lab records from the original portals into `src/data/`:

* `scrape.mjs`, `scrapeRepos.mjs` — Puppeteer-based scrapers for site content and repositories.
* `parseTeam.mjs`, `parsePublications.mjs`, `appendTeam.mjs` — Parsers for team and publication entries.
* `syncLattes.mjs` (`npm run sync:lattes`) — Pulls each member's public Lattes CV (summary, ORCID, education, research areas, awards, citation names) into `src/data/lattes.generated.json`, which the profile page merges with `team.ts`. Run it after adding a member or changing a Lattes link; it also flags links that point to another person's CV. It runs at maintenance time because the CNPq API sends no CORS headers (the browser cannot call it).
* `updateAwards.mjs`, `updateCourses.mjs`, `updateDb.mjs`, `updatePubs.mjs` — Incremental data store updaters.

---

## References

* https://scenerepresentations.org/
* https://www.lidia.dcce.ibilce.unesp.br/
* https://lipai.unifesp.br/
