# Portfolio — development instructions

Entry point for anyone (human or AI agent) changing this repository. The documents under
[`.agents/`](.agents/README.md) are part of these instructions. Explicit requests from the owner
take precedence. Architecture changes must be reflected in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Required reading

- [Engineering and React](.agents/engineering.md)
- [Content accuracy](.agents/content.md) (read before touching anything in `src/data/`)
- [Style, tooling, Docker and Makefile](.agents/tooling.md)
- [Security and privacy](.agents/security.md)

## Hard rules

1. **The showcased repositories are read-only.** Never push, branch, open issues/PRs or change
   settings in `DouglasLiao/bemfarma`, `quitto`, `sentinela` or `network-learn`. Read them from a throwaway clone.
2. **No invented facts.** No fabricated experience, metrics, users, coverage or deployments. Every
   project claim has an evidence level and a source path ([content.md](.agents/content.md)).
3. **Language.** Code, identifiers, comments, tests, docs and commit messages are in English.
   User-facing text lives only in `src/i18n/locales/` or in `{ pt, en }` content fields, always in
   both languages.
4. **Style.** No statement-ending semicolons, no trailing commas, single quotes (enforced by ESLint
   and Prettier).
5. **Types.** TypeScript `strict`. No `any`, no non-null assertions (`!`), no casts that hide
   invalid data. Treat external data as `unknown` and validate it.
6. **Workflow.** Run everything through the Makefile (`make help`), which runs in Docker. Do not
   document commands the repository does not provide.
7. **Static site.** No backend, runtime services or paid dependencies without the owner's approval.
   Keep the dependency list small; justify each new package.
8. **Secrets.** Never commit `.env` files, tokens or personal data that the owner has not approved
   for publication.

## Working process

1. Read the relevant code, docs and tests before proposing an abstraction or a dependency.
2. Make the smallest complete change. Keep components cohesive and data in `src/data/`.
3. Validate with `make check`; run `make ci` when routing, build, SEO or layout changes.
4. Update docs when behaviour, structure or decisions change.
5. Report what changed and what was run. Never claim a check passed unless it ran.

## Git hygiene

Commit or push only when the owner asks. Review the diff and stage explicit paths (no
`git add .`/`-A`). Use [Conventional Commits](https://www.conventionalcommits.org/) in English,
e.g. `feat(case-study): add Quitto lifecycle diagram`. Never commit `dist/`, reports or secrets.
