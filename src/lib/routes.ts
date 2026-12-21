import { LOCALES, type Locale } from '@/types'
import { projects } from '@/data/projects'

export const paths = {
  home: (locale: Locale) => `/${locale}`,
  projects: (locale: Locale) => `/${locale}/projects`,
  project: (locale: Locale, slug: string) => `/${locale}/projects/${slug}`,
  section: (locale: Locale, id: SectionId) => `/${locale}#${id}`
}

export type SectionId = 'about' | 'experience' | 'projects' | 'skills' | 'contact'

/** Replaces the locale prefix of a pathname, keeping the rest of the path. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(pt|en)(?=\/|$)/, '')
  return `/${target}${rest === '/' ? '' : rest}`
}

/** Every path that is prerendered to static HTML (excluding the root language chooser). */
export function staticPaths(): string[] {
  return LOCALES.flatMap((locale) => [
    paths.home(locale),
    paths.projects(locale),
    ...projects.map((p) => paths.project(locale, p.slug))
  ])
}
