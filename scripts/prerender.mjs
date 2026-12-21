// Build step 3 of 3: renders every known route to static HTML so each page has its own
// title, description, canonical URL, hreflang alternates and Open Graph tags without
// relying on client-side JavaScript. Also writes 404.html, sitemap.xml and robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, staticPaths, SITE_URL } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(join(dist, 'index.html'), 'utf8')

// Sends "/" to the stored or browser language before the bundle loads.
const rootRedirect = `<script>(function(){var l=null;try{l=localStorage.getItem('lang')}catch(e){}
if(l!=='pt'&&l!=='en'){var n=(navigator.languages||[navigator.language||'']).join(',').toLowerCase();
l=/(^|,)pt/.test(n)?'pt':/(^|,)en/.test(n)?'en':'pt'}location.replace('/'+l+location.hash)})()</script>`

function page(url, extraHead = '') {
  const { html, head, htmlLang } = render(url)
  return template
    .replace('<html lang="pt-BR">', () => `<html lang="${htmlLang}">`)
    .replace('<!--app-head-->', () => head + extraHead)
    .replace(
      '<div id="root"><!--app-html--></div>',
      () => `<div id="root" data-prerendered="${url}">${html}</div>`
    )
}

async function write(file, content) {
  const target = join(dist, file)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, content)
}

const routes = staticPaths()
await write('index.html', page('/', rootRedirect))
for (const route of routes) {
  await write(join(route.slice(1), 'index.html'), page(route))
}
await write('404.html', page('/404'))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .map((route) => {
    const rest = route.replace(/^\/(pt|en)/, '')
    const alt = (l, h) =>
      `    <xhtml:link rel="alternate" hreflang="${h}" href="${SITE_URL}/${l}${rest}"/>`
    return `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
${alt('pt', 'pt-BR')}
${alt('en', 'en')}
${alt('pt', 'x-default')}
  </url>`
  })
  .join('\n')}
</urlset>
`
await write('sitemap.xml', sitemap)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${routes.length + 2} pages for ${SITE_URL}`)
