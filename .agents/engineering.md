# Engineering and React

## Architecture

- The site is static and prerendered (`docs/ARCHITECTURE.md`). Every page must render with
  `StaticRouter` at build time: no `window`, `document` or `localStorage` during render. Use
  effects or `useSyncExternalStore` (with a server snapshot) for browser-only state.
- Server and client output must match on first render, or hydration breaks. Values that differ
  between them (theme, stored language) render a stable default and update after hydration.
- New routes go in `src/app/App.tsx` **and** `staticPaths()` in `src/lib/routes.ts`; metadata goes
  in `getRouteMeta()` in `src/lib/seo.ts`. A route missing from `staticPaths()` is not prerendered.

## Structure and dependencies

```text
app/ → pages/ → sections/ → components/ → lib/, data/, i18n/, types/
```

- Dependencies point to the right. `components/ui` has no business content; `data/` has no React.
- Use the `@/` alias for imports across folders and relative imports inside a folder.
- Keep content in `src/data/` as typed objects; components never hardcode project facts.

## React

- Function components and hooks only. No class components.
- One responsibility per component. Split by responsibility, not by line count, and avoid empty
  wrapper components.
- Derive values during render instead of copying them into state. Effects are for external systems
  (DOM, storage, document head) and must clean up after themselves.
- Never disable `react-hooks/exhaustive-deps` to silence a warning; fix the model instead.
- Stable keys from data (slugs, labels), never array indices for lists that can change.
- No `useMemo`/`useCallback` without a measured reason.

## Internationalisation

- UI strings: `src/i18n/locales/pt-BR.json` defines the shape; `en.json` must type-check against it
  and keep the same keys (unit test). JSON only: no functions or interpolation helpers.
- Content: `{ pt, en }` (`Localized`) fields; read them with `l()` from `useI18n()`.
- Dates and numbers through `Intl` (`src/lib/date.ts`). Never concatenate translated fragments
  into sentences.

## Accessibility

- Semantic elements first (`nav`, `main`, `section` with a heading, lists, `dl` for term/value).
- One `h1` per page and no skipped heading levels.
- Interactive elements are links or buttons with a visible focus state. Icon-only buttons need an
  `aria-label`. The accessible name must contain the visible text (WCAG 2.5.3).
- Colour is never the only signal (evidence badges also use a symbol and a word).
- Respect `prefers-reduced-motion`. No entrance animations, parallax or scroll effects.
- The axe audit in `tests/e2e/accessibility.spec.ts` must stay green in both themes.

## Testing

| Change                                                 | Test                                |
| ------------------------------------------------------ | ----------------------------------- |
| Pure logic in `lib/`, `data/`, `i18n/`                 | Unit test in `tests/unit/`          |
| Component behaviour (menu, toggles, links)             | Testing Library via `renderAt(url)` |
| Routing, prerendering, SEO tags, 404s, layout overflow | Playwright in `tests/e2e/`          |

- Query by role and accessible name; use `data-testid` only when there is no accessible handle.
- Tests must not depend on order or on another test's storage; clear `localStorage` after each.
- Do not mark a test as passing, or skip one, to get CI green.
