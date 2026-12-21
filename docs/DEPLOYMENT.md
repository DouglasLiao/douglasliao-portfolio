# Deployment (Vercel, free tier)

`vercel.json` sets the framework, build command (`npm run build`) and output (`dist`), with
security/cache headers. `/pt/projects/quitto` serves `dist/pt/projects/quitto/index.html` as a
directory index, so no rewrites are needed, and Vercel serves `dist/404.html` with a 404 status for
anything else.

`cleanUrls` is deliberately **off**: it would answer every `.html` path with a 308 redirect, and the
Google Search Console verification file (`public/google3b17f14befa63f8c.html`) must be served as
is. Do not rename, reformat or delete that file (it is excluded from Prettier).

## Steps

1. Create a GitHub repository for this site (suggested: `douglasliao-portfolio`) and push `main`.
2. On vercel.com → **Add New… → Project**, import the repository. The settings come from
   `vercel.json`. Node 22 or later (`engines` in `package.json`).
3. Add the environment variable **`VITE_SITE_URL`** = the production origin (e.g.
   `https://douglasliao.vercel.app`, the current production domain, or a custom domain), for Production and Preview.
   Canonical URLs, hreflang, Open Graph and the sitemap are built from it.
4. Deploy. HTTPS is automatic.
5. Check: `/` redirects to a language, `/pt/projects/bemfarma` returns 200, `/xyz` returns 404,
   `/sitemap.xml` lists 10 URLs with the right origin.
6. Push a commit and confirm a new deployment starts automatically; pull requests get preview URLs.

After a custom domain is added, update `VITE_SITE_URL` and redeploy.

## Local production check

```bash
make ci    # lint, typecheck, format, unit tests, build, Playwright + axe in Docker
make web   # serve the production image on http://localhost:8080 (docker/nginx.conf mirrors vercel.json)
```
