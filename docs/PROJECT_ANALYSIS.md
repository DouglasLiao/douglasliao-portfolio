# Project analysis

Read-only audit of the showcased repositories, done on **2026-12-21** from shallow clones of
their default branches. Nothing was pushed, opened or changed in them. The repository tests were
**not run** for this site (they need each project's Docker stack); claims are therefore marked
"implemented" (code and tests exist), never "verified".

| Repository                | Branch | Commit read                 |
| ------------------------- | ------ | --------------------------- |
| DouglasLiao/bemfarma      | master | `278fb01`                   |
| DouglasLiao/quitto        | main   | `d8a7ce1`                   |
| DouglasLiao/sentinela     | main   | `6914ddc`                   |
| DouglasLiao/network-learn | main   | `a78c058` (read 2026-12-29) |

## Corrections to the original brief

The brief was a good starting point, but these points did not match the repositories:

- **BemFarma.** The backend was migrated from Django/DRF to FastAPI + SQLAlchemy (ADR 0015).
  Only `accounts`, `catalog`, `inventory` and the messaging platform are implemented; `ordering`,
  `payments`, `prescriptions`, `fulfillment`, `compliance` and `notifications` are ~25-line
  scaffolds. `pricing` contains code (~1,400 lines) but the README does not list it as done, so the
  site does not claim it. The CSV/pandas import pipeline is not implemented. The Next.js frontend is
  a scaffold wired to design tokens and localisation.
- **Quitto.** Includes an event-sourced payroll lifecycle study (ADR 0018, phases 1–2 implemented,
  behind `PAYROLL_LIFECYCLE_EVENT_SOURCED`), not mentioned in the brief. Frontend statement coverage
  is 10.5 % (measured 2026-12-09, `docs/BACKLOG.md`). Seven business-rule divergences (N-1…N-7) are
  locked by tests and await product decisions. The password-reset e-mail has no consumer.
- **Sentinela.** Step 1 of 4 is done (skeleton + integration contract). There is no frontend and no
  AI agent yet; repositories are in memory (SQLAlchemy is step 2). Its README describes BemFarma as a
  "Django monolith plus a Go Stock Sync service", which no longer matches the BemFarma repository; the
  site describes only the contract, not BemFarma's stack, on the Sentinela page.

- **Redes Interativas (network-learn).** Added on 2026-12-29. A static Next.js site with 7 journeys
  and 37 simulators (README). It has no CI workflow in the repository; tests run through `make check`
  (Vitest engines, Playwright e2e against the production image). No production URL is documented,
  so the case study links only to the repository.

## Where each claim comes from

Every functionality, test and status line in `src/data/projects/*.ts` has a `source.path` that the
case study links to on GitHub. To re-audit, open those links and update the level if needed.
