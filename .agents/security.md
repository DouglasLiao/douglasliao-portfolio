# Security and privacy

- **Secrets.** The site needs none. Never add tokens, API keys or `.env` files to the repository or
  the bundle. Anything prefixed `VITE_` is public by design: only the site URL belongs there.
- **Personal data.** Publish only what the owner approved (`src/data/profile`). E-mail, phone,
  address and documents stay out until the owner confirms them.
- **Source repositories.** Read-only. Do not copy private code, `.env` values or internal URLs from
  them into this site.
- **External links.** Use `ExternalLink` (`target="_blank"` + `rel="noopener noreferrer"`). Link to
  `https://` URLs only.
- **HTML.** Do not use `dangerouslySetInnerHTML`. The prerender step escapes every value written
  into `<head>` (`renderHeadTags`); keep it that way.
- **Headers.** `vercel.json` and `docker/nginx.conf` send `nosniff`, `DENY` framing,
  `strict-origin-when-cross-origin` referrers and a restrictive `Permissions-Policy`. Keep both
  files in step. A Content-Security-Policy would have to allow the two inline scripts (theme and
  language redirect) by hash; add it together with a test.
- **Dependencies.** Prefer no new dependency. Before adding one, check its maintenance and size,
  and keep `npm audit` clean. Dependabot opens update PRs weekly.
- **Containers.** The runtime image is unprivileged nginx on port 8080 and contains only `dist/`.
