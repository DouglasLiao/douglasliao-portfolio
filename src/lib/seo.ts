import { LOCALES, type Locale } from '@/types'
import { messages, isLocale, DEFAULT_LOCALE } from '@/i18n'
import { getProject } from '@/data/projects'
import { profile } from '@/data/profile/profile'
import { SITE_URL } from './site'
import { switchLocalePath } from './routes'

export interface RouteMeta {
  title: string
  description: string
  locale: Locale
  htmlLang: string
  ogLocale: string
  canonical: string
  alternates: { hrefLang: string; href: string }[]
  image: string
  type: 'website' | 'article' | 'profile'
  indexable: boolean
}

const url = (path: string) => `${SITE_URL}${path === '/' ? '' : path}` || SITE_URL

/** Metadata for a pathname. Pure, so the prerender step and the client share it. */
export function getRouteMeta(pathname: string): RouteMeta {
  const clean = pathname.replace(/\/+$/, '') || '/'
  const [, first, section, slug, ...extra] = clean.split('/')
  const locale = isLocale(first) ? first : DEFAULT_LOCALE
  const t = messages[locale]
  const image = `${SITE_URL}${profile.photo.src}`

  const alternatesFor = (path: string) => [
    ...LOCALES.map((l) => ({
      hrefLang: messages[l].meta.htmlLang,
      href: url(switchLocalePath(path, l))
    })),
    { hrefLang: 'x-default', href: url(switchLocalePath(path, DEFAULT_LOCALE)) }
  ]

  const base = {
    locale,
    htmlLang: t.meta.htmlLang,
    ogLocale: t.meta.ogLocale,
    image
  }

  const notFound: RouteMeta = {
    ...base,
    title: `${t.meta.notFoundTitle} · Douglas Liao`,
    description: t.notFound.text,
    canonical: url(clean),
    alternates: [],
    type: 'website',
    indexable: false
  }

  if (clean === '/') {
    return {
      ...base,
      title: t.meta.siteTitle,
      description: t.meta.homeDescription,
      canonical: url('/'),
      alternates: alternatesFor(`/${DEFAULT_LOCALE}`),
      type: 'profile',
      indexable: false
    }
  }
  if (!isLocale(first) || extra.length > 0) return notFound

  if (section === undefined) {
    return {
      ...base,
      title: t.meta.siteTitle,
      description: t.meta.homeDescription,
      canonical: url(clean),
      alternates: alternatesFor(clean),
      type: 'profile',
      indexable: true
    }
  }
  if (section === 'projects' && slug === undefined) {
    return {
      ...base,
      title: `${t.meta.projectsTitle} · Douglas Liao`,
      description: t.meta.projectsDescription,
      canonical: url(clean),
      alternates: alternatesFor(clean),
      type: 'website',
      indexable: true
    }
  }
  const project = section === 'projects' ? getProject(slug) : undefined
  if (project) {
    return {
      ...base,
      title: `${project.name}: ${t.projects.caseStudy} · Douglas Liao`,
      description: project.tagline[locale],
      canonical: url(clean),
      alternates: alternatesFor(clean),
      image: `${SITE_URL}/images/og/${project.slug}.png`,
      type: 'article',
      indexable: true
    }
  }
  return notFound
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Renders the <head> tags for a route as an HTML string (used at prerender time). */
export function renderHeadTags(meta: RouteMeta): string {
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<link rel="canonical" href="${escape(meta.canonical)}" />`,
    ...meta.alternates.map(
      (a) => `<link rel="alternate" hreflang="${escape(a.hrefLang)}" href="${escape(a.href)}" />`
    ),
    `<meta name="robots" content="${meta.indexable ? 'index, follow' : 'noindex, follow'}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    '<meta property="og:site_name" content="Douglas Liao" />',
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta property="og:url" content="${escape(meta.canonical)}" />`,
    `<meta property="og:image" content="${escape(meta.image)}" />`,
    `<meta property="og:locale" content="${meta.ogLocale}" />`,
    `<meta name="twitter:card" content="${meta.type === 'article' ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escape(meta.title)}" />`,
    `<meta name="twitter:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:image" content="${escape(meta.image)}" />`
  ]
  return tags.join('\n    ')
}
