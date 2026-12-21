// Serves dist/ the way Vercel does: /a/b → /a/b/index.html, unknown paths → 404.html with
// status 404, malformed URLs → 400. Used by the Playwright suite. Listens on localhost only
// unless HOST is set (e.g. HOST=0.0.0.0 inside a container).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? 'dist')
const port = Number(process.env.PORT ?? 4173)
const host = process.env.HOST ?? '127.0.0.1'
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8'
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

/** The decoded pathname, or null when the request URL is malformed (e.g. "/%"). */
function requestPath(url) {
  try {
    return decodeURIComponent(new URL(url ?? '/', 'http://x').pathname)
  } catch {
    return null
  }
}

async function handle(req, res) {
  const pathname = requestPath(req.url)
  if (pathname === null) {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' })
    return res.end('Bad request')
  }
  const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, '')
  const candidates = [join(root, safe), join(root, safe, 'index.html'), join(root, `${safe}.html`)]
  for (const file of candidates) {
    if (file.startsWith(root) && (await isFile(file))) {
      res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' })
      return res.end(await readFile(file))
    }
  }
  res.writeHead(404, { 'content-type': types['.html'] })
  res.end(await readFile(join(root, '404.html')))
}

createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error)
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' })
    res.end('Internal error')
  })
}).listen(port, host, () => console.log(`serving ${root} on http://${host}:${port}`))
