import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from '@/app/App'
import { getRouteMeta, renderHeadTags } from '@/lib/seo'
import { staticPaths } from '@/lib/routes'
import { SITE_URL } from '@/lib/site'

/** Used only at build time by scripts/prerender.mjs. */
export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  )
  const meta = getRouteMeta(url)
  return { html, head: renderHeadTags(meta), htmlLang: meta.htmlLang }
}

export { staticPaths, SITE_URL }
