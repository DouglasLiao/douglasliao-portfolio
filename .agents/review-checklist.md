# Review checklist

Before asking for review:

- [ ] `make check` passes; `make ci` passes when routing, build, SEO, layout or styles changed.
- [ ] Both languages updated with the same meaning; no hardcoded user-facing strings.
- [ ] New claims have an evidence level and a `source.path`; nothing marked `verified` by an agent.
- [ ] No unconfirmed personal data, secrets or `.env` content.
- [ ] New pages are in `staticPaths()` and `getRouteMeta()`.
- [ ] Keyboard navigation, focus states and the axe audit are fine in both themes.
- [ ] No new dependency, or a written reason for it.
- [ ] Docs updated (`docs/`, `.agents/`) when behaviour or decisions changed.
- [ ] Commit messages follow Conventional Commits, in English.
