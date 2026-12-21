# Content accuracy

The site is used in interviews: every statement must survive "show me where".
The full policy is [`docs/CONTENT_POLICY.md`](../docs/CONTENT_POLICY.md); these are the rules to apply.

## Evidence levels (`EvidenceLevel` in `src/types`)

| Level         | Use when                                                         | Source required |
| ------------- | ---------------------------------------------------------------- | --------------- |
| `verified`    | The owner ran it for this portfolio. Agents never set this level | Yes             |
| `implemented` | Code and tests exist in the repository                           | Yes             |
| `documented`  | An accepted ADR or design that is not (fully) built              | Yes             |
| `planned`     | Listed on a roadmap or backlog                                   | Yes             |

## Rules

- Before writing a claim, open the file that supports it and put its repository-relative path in
  `source.path`. If you cannot find one, leave the claim out.
- Do not round up: "scaffold", "study", "planned" stay as they are. If the README and the code
  disagree, describe the more conservative one and note it in `docs/PROJECT_ANALYSIS.md`.
- Figures (coverage, sizes, counts) only when the repository states them, with their date.
- Profile data (`src/data/profile`, `src/data/experience`) only after the owner confirms it.
  Unknown values stay `null` or empty, which hides them.
- Write both languages in the same change, with the same meaning. Keep technical names in English.
- Re-run `make test`: `validateProject` rejects empty translations and items without a source.

## System maps

- Nodes are real processes or stores (Compose services, workers, databases, brokers) or actors.
  Edges are real calls or messages; take them from compose files, client code, configs and ADRs.
- A connection that exists only as code with no running process says so in the node detail.
- Planned parts keep `planned`; known gaps (for example a publisher without a subscriber) are
  `documented`. Keep labels short (about 25 characters); details go in the node.
- List the source files in the comment at the top of each `systems/*.ts` file.

## Updating after a repository changes

1. Pull a fresh clone of the source repository (read-only).
2. Re-read the README, ADRs, roadmap or backlog, and the files referenced in `source.path`.
3. Update the data and the commit hash/date in `docs/PROJECT_ANALYSIS.md`.
