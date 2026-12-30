# Architecture

A static, prerendered React site. No backend, no runtime services, no paid dependencies.

## Decisions

### 1. Static prerendering instead of a client-only SPA

Each case study must be independently indexable and shareable with correct Open Graph tags.
Social crawlers do not run JavaScript, so a client-only SPA would show the same tags on every URL.

The build has three steps (`npm run build`):

1. `vite build` — client bundle and `dist/index.html` template.
2. `vite build --ssr src/entry-server.tsx` — a Node build of the same route tree.
3. `scripts/prerender.mjs` — renders every path from `staticPaths()` with `StaticRouter`, injects
   the head tags from `getRouteMeta()` and writes `dist/<path>/index.html`, `404.html`,
   `sitemap.xml` and `robots.txt`.

The client hydrates a page only when `#root[data-prerendered]` equals the current path, so
`404.html` (served for any unknown URL) renders fresh instead of producing a hydration mismatch.
A framework (Next.js, Astro) would do this too; with twelve known pages, ~60 lines of script were
smaller than a framework dependency.

### 2. Language in the URL

`/en/...` and `/pt/...` are separate, crawlable pages with `hreflang` alternates and `x-default`
pointing to English, the default language (owner's decision). `/` sends visitors to the stored
language (`localStorage.lang`), otherwise to English, using an inline script before the bundle loads;
the browser language is deliberately not used. English also comes first in the language selector.
`LocaleLayout` stores the language whenever a localised page renders.

### 3. Typed translations instead of i18next

UI strings live in plain JSON files, `src/i18n/locales/pt-BR.json` and `en.json`. `Messages` is the
type TypeScript infers from `pt-BR.json` and `en.json` is assigned to it, so a missing key is a
compile error; a unit test checks that both files have the same keys and list lengths.
Long-form project content is stored next to the data as `{ pt, en }` pairs. This removes a runtime
dependency and string-key lookups.

### 4. Content as data, with evidence levels

`src/data/` holds all content. Projects follow the `Project` type in `src/types`. Every claim has an
`EvidenceLevel` (`verified`, `implemented`, `documented`, `planned`) and a source path. See
`CONTENT_POLICY.md`. Unconfirmed profile fields are `null` and hidden; the Experience section and
its navigation link disappear while `experience` is empty.

### 5. Theme

Tokens are CSS variables switched by `.dark` on `<html>` (`src/styles/index.css`). An inline script
in `index.html` applies the stored or system theme before first paint. React reads the theme with
`useSyncExternalStore`, rendering "light" on the server so hydration matches.

### 6. System maps with React Flow, loaded on demand

Each case study shows how the parts of the system communicate (`SystemMap` in
`src/data/projects/systems/`): services, workers, stores and brokers as nodes, calls and messages
as edges, each with an evidence level. `@xyflow/react` renders it, because pan, zoom and fit-to-view
make a 9–10 node map readable on any screen.

- React Flow measures the DOM, so it is never prerendered. `SystemMapFigure` renders the legend
  and a text list of every connection at build time; the canvas (`SystemFlowCanvas`) is a
  `React.lazy` chunk (~87 kB gzipped with CSS) that loads only on case-study pages after hydration.
- The text list is the accessible and indexable version; the canvas is a visual aid.
- Positions are written by hand in the data (no auto-layout dependency); `pickSides()` in
  `src/lib/systemMap.ts` chooses which sides an edge connects. `validateSystemMap()` rejects
  unknown endpoints, duplicates and isolated nodes.
- The canvas is read-only: no dragging, selecting or connecting. Wheel scrolling keeps scrolling
  the page; touch devices pinch to zoom instead of panning, so the page never traps a finger.
- Theme: React Flow's CSS variables are mapped to our tokens in `src/styles/index.css`, and its
  stylesheet already follows the `.dark` class on `<html>`.
- Extra maps: `architecture.flows` (optional `FlowMap[]`) adds more React Flow figures under the
  system map, such as a repository layer map or a flowchart. Each one reuses `SystemMapFigure`
  (with its own `data-testid`, `flow-map-<n>`) and goes through the same `validateProject()` checks.

## Layout

```text
src/
├── app/            route tree (App.tsx) and LocaleLayout
├── components/     layout, navigation, projects, ui
├── pages/          HomePage, ProjectsPage, ProjectDetailsPage, NotFoundPage, RootRedirect
├── sections/       homepage sections (Hero, About, Projects, Experience, Skills, Contact)
├── data/           projects, profile, experience, skills
├── i18n/           provider + locales
├── lib/            routes, seo, theme, site URL, dates
├── styles/         Tailwind entry and design tokens
├── main.tsx        browser entry (hydrate or render)
└── entry-server.tsx  build-time render entry
scripts/            prerender.mjs, serve-dist.mjs (Vercel-like local server for E2E)
tests/unit          Vitest + Testing Library
tests/e2e           Playwright against the production build
```

## Routes

| Path                    | Page                                                     |
| ----------------------- | -------------------------------------------------------- |
| `/`                     | language redirect (not indexed)                          |
| `/:lang`                | home: hero, about, projects, experience, skills, contact |
| `/:lang/projects`       | project index                                            |
| `/:lang/projects/:slug` | case study (12 sections)                                 |
| anything else           | 404 (status 404, `noindex`)                              |

Contact is a homepage section (`/:lang#contact`), not a separate route: it holds only links, and a
separate page would duplicate content.

## Dependencies

Runtime: `react`, `react-dom`, `react-router`, `lucide-react` and `@xyflow/react` (case-study pages only). Everything else is a dev dependency.
