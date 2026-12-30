import { describe, expect, it } from 'vitest'
import { hashToId } from '@/lib/hash'
import { staticPaths, switchLocalePath } from '@/lib/routes'
import { getRouteMeta, renderHeadTags } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

describe('navigation utilities', () => {
  it('switches the locale prefix and keeps the rest of the path', () => {
    expect(switchLocalePath('/pt/projects/quitto', 'en')).toBe('/en/projects/quitto')
    expect(switchLocalePath('/en', 'pt')).toBe('/pt')
    expect(switchLocalePath('/', 'en')).toBe('/en')
  })

  it('lists every prerendered page in both languages', () => {
    expect(staticPaths()).toEqual([
      '/en',
      '/en/projects',
      '/en/projects/bemfarma',
      '/en/projects/quitto',
      '/en/projects/sentinela',
      '/en/projects/network-learn',
      '/pt',
      '/pt/projects',
      '/pt/projects/bemfarma',
      '/pt/projects/quitto',
      '/pt/projects/sentinela',
      '/pt/projects/network-learn'
    ])
  })
})

describe('route metadata', () => {
  it('gives each case study its own title, canonical URL and alternates', () => {
    const meta = getRouteMeta('/en/projects/bemfarma')
    expect(meta.title).toContain('BemFarma')
    expect(meta.htmlLang).toBe('en')
    expect(meta.canonical).toBe(`${SITE_URL}/en/projects/bemfarma`)
    expect(meta.alternates).toEqual([
      { hrefLang: 'en', href: `${SITE_URL}/en/projects/bemfarma` },
      { hrefLang: 'pt-BR', href: `${SITE_URL}/pt/projects/bemfarma` },
      { hrefLang: 'x-default', href: `${SITE_URL}/en/projects/bemfarma` }
    ])
    expect(meta.indexable).toBe(true)
  })

  it('marks unknown pages as not indexable', () => {
    expect(getRouteMeta('/en/projects/unknown').indexable).toBe(false)
    expect(getRouteMeta('/fr').indexable).toBe(false)
    expect(getRouteMeta('/pt/projects/quitto/extra').indexable).toBe(false)
  })

  it('uses a project preview image on case studies', () => {
    const meta = getRouteMeta('/en/projects/quitto')
    expect(meta.image).toBe(`${SITE_URL}/images/og/quitto.png`)
    expect(renderHeadTags(meta)).toContain('summary_large_image')
  })

  it('ignores a trailing slash', () => {
    expect(getRouteMeta('/pt/').canonical).toBe(`${SITE_URL}/pt`)
  })

  it('escapes values written into HTML', () => {
    const html = renderHeadTags({ ...getRouteMeta('/pt'), title: 'a "b" <c>' })
    expect(html).toContain('<title>a &quot;b&quot; &lt;c&gt;</title>')
    expect(html).toContain('og:image')
    expect(html).toContain('twitter:card')
  })
})

describe('hash links', () => {
  it('decode escaped ids and survive malformed escapes', () => {
    expect(hashToId('#contact')).toBe('contact')
    expect(hashToId('#caf%C3%A9')).toBe('café')
    expect(hashToId('#%')).toBe('%')
    expect(hashToId('#%E0%A4%A')).toBe('%E0%A4%A')
  })
})
