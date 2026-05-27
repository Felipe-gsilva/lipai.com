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
  * `TeamCard.tsx`: Researcher profile cards with status indicators.
* **Organisms (`src/components/organisms/`)**: Complex components managing independent sections.
  * `Header.tsx`: Sticky glassmorphism header with theme toggle (dark/light) and mobile accordion.
  * `Footer.tsx`: Information columns and monospace copyright stamp.
  * `HeroSection.tsx`: Core visual brand introduction with glowing accents.
  * `FunderBar.tsx`: Grayscale supporting agency logos with colored hover filters.
  * `MissionSection.tsx` & `UpdatesSection.tsx`: Layout sections wrapping grids.
* **Templates (`src/components/templates/`)**: Content grids and layout shells.
  * `PageLayout.tsx`: Common page skeleton with banner titles.
* **Pages (`src/components/pages/`)**: Full matched routes.
  * `HomePage.tsx`, `AboutPage.tsx`, `ResearchPage.tsx`, `PublicationsPage.tsx`, `NewsPage.tsx`, `JoinUsPage.tsx`.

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

## How to Integrate TanStack Query (React Query)

If this application transitions from a fully static model to a dynamic API model, follow these integration steps to configure **TanStack Query** for caching, fetching, and server synchronization:

### 1. Install Dependencies
```bash
bun install @tanstack/react-query
```

### 2. Configure Query Client (`src/main.tsx`)
Initialize the `QueryClient` and wrap your application in the `QueryClientProvider` to supply the reactive queries caching scope globally:

```tsx
// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.tsx';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes cache stale
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <App />
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
);
```

### 3. Replace Mock Database with Custom API Hooks
Create a hooks folder (e.g. `src/hooks/usePublications.ts`) and execute standard fetches using the `useQuery` hook:

```typescript
// src/hooks/usePublications.ts
import { useQuery } from '@tanstack/react-query';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  source: string;
  year: number;
  type: string;
}

const fetchPublications = async (category: string): Promise<Publication[]> => {
  const res = await fetch(`https://api.lipai.com/publications?category=${category}`);
  if (!res.ok) throw new Error('Network error fetching publications');
  return res.json();
};

export const usePublications = (category: string) => {
  return useQuery({
    queryKey: ['publications', category],
    queryFn: () => fetchPublications(category),
  });
};
```

### 4. Consume inside Page Components
Inside components, toggle loading indicators and display server content dynamically:

```tsx
// src/components/pages/PublicationsPage.tsx snippet
import { usePublications } from '../../hooks/usePublications';

const { data: publications, isLoading, error } = usePublications('Journal');

if (isLoading) return <div className="text-center py-12">Loading scientific papers...</div>;
if (error) return <div className="text-red-500">Failed to fetch publications.</div>;

return (
  <div className="flex flex-col gap-4">
    {publications.map((pub) => (
      <PublicationItem key={pub.id} {...pub} />
    ))}
  </div>
);
```
