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

`/pt/...` and `/en/...` are separate, crawlable pages with `hreflang` alternates and `x-default`
pointing to Portuguese. `/` sends visitors to the stored language (`localStorage.lang`), then the
browser language, then Portuguese, using an inline script before the bundle loads.
`LocaleLayout` stores the language whenever a localised page renders.

### 3. Typed translations instead of i18next

UI strings live in `src/i18n/locales/*.ts`. `en.ts` is typed as `Messages`, derived from
`pt-BR.ts`, so a missing key is a compile error, and a unit test checks that list lengths match.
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

Runtime: `react`, `react-dom`, `react-router`, `lucide-react`. Everything else is a dev dependency.
