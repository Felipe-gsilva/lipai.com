# LIPAI | Interdisciplinary Image Processing & Analysis Lab

Welcome to the official frontend portal of the **LIPAI** (Laboratório Interdisciplinar de Processamento e Análise de Imagens) research laboratory. This application is constructed as a 100% static, responsive, high-performance React + TypeScript Single Page Application (SPA), styled utilizing **Tailwind CSS v4.0** and following the **Atomic Design Pattern**.

---

## Architecture & Directory Structure

We use the **Atomic Design pattern** to isolate layout boundaries and guarantee clean reusable structures:

* **Atoms (`src/components/atoms/`)**: Smallest indivisible UI units.
  * `Button.tsx`: Interactive custom action buttons with scale feedback.
  * `Badge.tsx`: Colorful category metadata badges.
  * `Icon.tsx`: Premium custom SVG outline paths.
  * `Logo.tsx`: Brand vector gradient rounded square logo matching the guidelines.
* **Molecules (`src/components/molecules/`)**: Combinations of atoms working together.
  * `MissionCard.tsx`: Grid blocks detailing educational and research targets.
  * `UpdateCard.tsx`: horizontal/vertical cards with category badges and zoom image hover effects.
  * `DropdownMenu.tsx`: Hover-triggered navigation selectors.
  * `PublicationItem.tsx`: Citation listing for scientific paper logs.
  * `TeamCard.tsx`: Researcher profile cards with status indicators, initials-based dynamic gradient fallbacks for missing avatars, and hover zoom animations.
* **Organisms (`src/components/organisms/`)**: Complex components managing independent sections.
  * `Sidebar.tsx`: Unified navigation manager providing a **left-aligned vertical collapsible sidebar** for desktop screens (with expanding accordion sub-menus, dark logo `/lipai_01_preto 1.svg`, and header-aligned icon actions) and a top sticky header bar for mobile drawer menus.
  * `Footer.tsx`: Information columns and monospace copyright stamp.
  * `HeroSection.tsx`: Core visual brand introduction with glowing accents and a prominent `200px` centered colored logo `/lipai_01_cor.png`.
  * `FunderBar.tsx`: Grayscale supporting agency logos with colored hover filters.
  * `UniversitiesBar.tsx`: Partner university grayscale logos with responsive layout and color filtering on hover.
  * `MissionSection.tsx` & `UpdatesSection.tsx`: Layout sections wrapping grids.
* **Templates (`src/components/templates/`)**: Content grids and layout shells.
  * `PageLayout.tsx`: Common page skeleton with banner titles.
* **Pages (`src/components/pages/`)**: Full matched routes.
  * `HomePage.tsx`, `AboutPage.tsx`, `ResearchPage.tsx`, `PublicationsPage.tsx`, `NewsPage.tsx`, `JoinUsPage.tsx`.
* **Data Stores (`src/data/`)**: Consolidated static structures and configurations.
  * `database.ts`: The primary relational database containing 44 team member profiles (including detailed bios, GitHub, LinkedIn, Lattes, and email links), news, course schedules, publications, awards, and open positions.
  * `funders.ts`: Supporting agency structural configurations and asset paths.
  * `universities.ts`: Partner institution asset configurations and site links.

---

## Routing System

The routing is powered by `react-router-dom` using `<HashRouter>` to guarantee client-side route persistence and 100% static host compatibility (avoiding 404 server reload errors):
* Home: `/`
* About Us: `/about-us/history`, `/about-us/team`, `/about-us/teaching`, `/about-us/awards`
* Research Core: `/research/lines`, `/research/projects`, `/research/repository`
* Publications: `/publications/journals`, `/publications/conferences`, `/publications/books`, `/publications/talks`
* News & Events: `/news/announcements`, `/news/participations`
* Join Us: `/join-us/information`, `/join-us/openings`, `/join-us/contact`

---

## Core UI & Branding Features

This portal incorporates modern, premium responsive layout features matching strict visual design parameters:

* **Left Collapsible Vertical Sidebar (`Sidebar.tsx`)**:
  * **Expanded (`w-64`)**: Displays the dark brand logo `/lipai_01_preto 1.svg`, sitemap label, navigation items with custom outlines, and accordion click sub-menus. The Theme Toggler (icon-only) and Collapse trigger (icon-only) buttons are placed horizontally beside the logo (on its right side).
  * **Collapsed (`w-20`)**: Hides text descriptions, expand markers, and sub-menus to keep only the compact, centered icons. The logo and the two header buttons automatically re-arrange vertically into a centered column layout (`flex-col items-center gap-3`).
* **Dark Mode Inversion**: Inside `Logo.tsx`, the dark logo uses the `dark:invert` utility class to ensure `/lipai_01_preto 1.svg` instantly shifts to white in dark mode, maintaining high contrast against dark surface panels.
* **Centered Colored Logo**: Rendered prominent at `200px` in the center of the Home page Hero banner, creating a beautiful first impression.

* **Branded Favicon**: Linked to `/lipai-mini.png` inside `index.html` to natively display the LIPAI visual crest on browser tabs.

---

## Getting Started & Execution

To run this application locally, you will need **Node.js** (v18+ recommended) and **npm** installed on your system.

### 1. Install Dependencies
First, restore all project dependencies defined in `package.json`:
```bash
npm install
```

### 2. Local Development Server
Start the local Vite development server to view the website with hot-reloading support:
```bash
npm run dev
```
By default, the application will be available at `http://localhost:5173`. Open this URL in your web browser to interact with the responsive, high-performance portal!

### 3. Production Build & Bundling
To generate a fully optimized static production build:
```bash
npm run build
```
This compiles the TypeScript code and bundles assets under the `dist/` directory. The generated files are 100% static and ready to be hosted on any web server or static platform (like GitHub Pages, Netlify, or Vercel).

### 4. Preview the Production Build
To preview the production bundle locally before deploying it:
```bash
npm run preview
```

### 5. Code Linting
Run ESLint to check for code format or potential runtime issues:
```bash
npm run lint
```

---

## Data Scrapers & Automation

The project includes core automation and scraper utilities in the `scripts/` directory for data synchronization:
* **Scraping**: Run custom puppeteer routines to pull from source portals:
  ```bash
  node scripts/scrape.mjs
  node scripts/scrapeRepos.mjs
  ```
* **Parsing & Injection**: After scraping, you can parse the raw data directly into the structured data format located at `src/data/database.ts`:
  ```bash
  node scripts/parseTeam.mjs
  node scripts/parsePublications.mjs
  ```

-- 

## References

- https://scenerepresentations.org/
- https://www.lidia.dcce.ibilce.unesp.br/
