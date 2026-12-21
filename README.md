# Douglas Liao — portfolio

Bilingual (pt-BR / en), statically prerendered portfolio with three technical case studies:
[BemFarma](https://github.com/DouglasLiao/bemfarma), [Quitto](https://github.com/DouglasLiao/quitto)
and [Sentinela](https://github.com/DouglasLiao/sentinela). Those repositories are read-only
references; this site has its own repository and never modifies them.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router, lucide-react. Tests with
Vitest + Testing Library and Playwright. Hosted on Vercel as static files.

## Commands

Everything runs in Docker through the Makefile (`make help` lists the targets). You need Docker with
Compose v2 and GNU Make (on Windows: `winget install ezwinports.make`, or run from WSL).

```bash
make setup      # build the images (again after changing package.json)
make dev        # Vite dev server on http://localhost:5173 (DEV_PORT=5174 if taken)
make check      # lint, typecheck, format check, unit and integration tests
make build      # production build into dist/ (client, SSR, prerender)
make e2e        # Playwright on desktop + mobile, with an axe WCAG audit
make web        # production nginx image on http://localhost:8080
make ci         # everything CI runs
```

Copy `.env.example` to `.env` to set `VITE_SITE_URL` or other ports.

## Contributing

Read [AGENTS.md](AGENTS.md) and [.agents/](.agents/README.md) first: code style (no semicolons, no
trailing commas), architecture, content-accuracy and security rules. Use Conventional Commits.

## Editing content

| What                     | Where                                                            |
| ------------------------ | ---------------------------------------------------------------- |
| Name, links, photo       | `src/data/profile/profile.ts` (a `null` link stays hidden)       |
| Employment and education | `src/data/experience/experience.ts` (section hidden while empty) |
| Case studies             | `src/data/projects/<slug>.ts`                                    |
| Skills                   | `src/data/skills/skills.ts`                                      |
| Interface text           | `src/i18n/locales/pt-BR.json` and `en.json`                      |

Read [docs/CONTENT_POLICY.md](docs/CONTENT_POLICY.md) first: every claim carries an evidence level
and a source path in the original repository.

## Documentation

- [docs/PROJECT_ANALYSIS.md](docs/PROJECT_ANALYSIS.md): audit of the three repositories
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): prerendering, routing, i18n, theme decisions
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md): tokens, typography, components, motion
- [docs/CONTENT_POLICY.md](docs/CONTENT_POLICY.md): accuracy rules
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Vercel setup and checks
