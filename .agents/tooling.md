# Style, tooling, Docker and Makefile

## JavaScript and TypeScript style

- No statement-ending semicolons (`@stylistic/semi: never`) and no trailing commas
  (`@stylistic/comma-dangle: never`). Single quotes, double quotes in JSX, two-space indentation.
- Where ASI would be ambiguous (a line starting with `(`, `[` or a template literal), rewrite the
  expression; if that is not clearer, Prettier's leading `;` is acceptable.
- `const` by default, `let` only when reassigned, never `var`. Strict equality. Type-only imports
  (`import { type X }`). Handle or `void` every promise.

## ESLint and Prettier

- `eslint.config.js` (flat config) extends `@eslint/js`, `typescript-eslint` recommended
  **type-checked**, React Hooks and React Refresh, plus `@stylistic` rules.
- Prettier (`.prettierrc.json`: `semi: false`, `singleQuote: true`, `trailingComma: none`) owns
  layout. ESLint does not enable layout rules that could disagree with it.
- Lint runs with `--max-warnings=0`. Disable a rule only on the narrowest line, with a comment that
  explains why.
- `eslint-plugin-jsx-a11y` is not installed because it does not support ESLint 10 yet; the
  Playwright axe audit covers accessibility. Revisit when the plugin supports ESLint 10.

## Docker and Makefile

- Docker is the supported runtime; the root `Makefile` is the command interface. `make help` lists
  the targets. CI runs the same targets.
- `compose.yaml` services: `tools` (one-off commands), `dev` (Vite on :5173), `web` (production
  nginx on :8080), `e2e` (Playwright image). Source is bind-mounted; `node_modules` lives in the
  container.
- After changing `package.json`, run `make setup` so the images get the new dependencies.
- Pin versions: Node in `.nvmrc` and the `Dockerfile`, the Playwright image tag to
  `@playwright/test`, and nginx to a minor version. Update them together.

| Target                  | Runs                                                           |
| ----------------------- | -------------------------------------------------------------- |
| `make check`            | lint, typecheck, format-check, unit tests                      |
| `make build`            | production build into `dist/`                                  |
| `make e2e`              | Playwright (desktop + mobile, axe audit) against a fresh build |
| `make ci`               | `check`, `build` and `e2e`                                     |
| `make dev` / `make web` | dev server / production image                                  |

## Expected checks

| Changed area                                | Run                                                    |
| ------------------------------------------- | ------------------------------------------------------ |
| Docs only                                   | Check links and consistency                            |
| Content or components                       | `make check`                                           |
| Routing, SEO, build scripts, layout, styles | `make ci`                                              |
| Docker, Makefile, CI                        | The affected targets from a clean state (`make clean`) |
