# Content policy

The site is used in interviews, so every statement must survive "show me".

## Evidence levels

| Level         | Meaning                                                          | Who may set it               |
| ------------- | ---------------------------------------------------------------- | ---------------------------- |
| `verified`    | Implemented and executed by the owner for this portfolio         | Owner only, after running it |
| `implemented` | Code and tests exist in the repository; not re-run for this site | Anyone, with a source path   |
| `documented`  | An accepted decision (ADR) that is not fully built               | Anyone, with a source path   |
| `planned`     | On the repository roadmap or backlog                             | Anyone, with a source path   |

A unit test fails if any item is `verified`, so the level is only raised on purpose (update the test
when you do).

## Rules

1. Never publish metrics, user counts, benchmarks, coverage figures or deployments that the
   repository does not state. The only figures used (Quitto's 10.5 % frontend coverage and the 3 MB
   bundle) come from `docs/BACKLOG.md`, with the date it gives.
2. Never describe incomplete functionality as done. Use `documented` or `planned`.
3. Every status item carries a `source.path` (enforced by `validateProject`).
4. Professional history, education, LinkedIn, résumé and e-mail appear only after the owner confirms
   them. Until then they are `null` / empty and hidden.
5. Nothing from private repositories, `.env` files or credentials is copied here.
6. Both languages say the same thing. Translate the meaning; do not add claims in one language only.

## Updating a case study

1. Re-read the repository (README, ADRs, roadmap/backlog, tests).
2. Edit `src/data/projects/<slug>.ts`.
3. Run `npm run test` — `validateProject` catches empty translations and missing sources.
