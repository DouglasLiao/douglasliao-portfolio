import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getRouteMeta } from '@/lib/seo'

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value)
}

/**
 * Keeps <title>, description, canonical and lang in sync during client-side
 * navigation. The full tag set is written into each page's HTML at prerender time.
 */
export function DocumentMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = getRouteMeta(pathname)
    document.title = meta.title
    document.documentElement.lang = meta.htmlLang
    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('link[rel="canonical"]', 'href', meta.canonical)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', meta.canonical)
    setMeta('meta[property="og:locale"]', 'content', meta.ogLocale)
    setMeta('meta[name="twitter:title"]', 'content', meta.title)
    setMeta('meta[name="twitter:description"]', 'content', meta.description)
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => {
      const match = meta.alternates.find((a) => a.hrefLang === link.getAttribute('hreflang'))
      if (match) link.setAttribute('href', match.href)
    })
  }, [pathname])
  return null
}
