import type { Localized } from '@/types'

/**
 * Professional profile. Only confirmed information goes here (docs/CONTENT_POLICY.md).
 * A `null` link is hidden everywhere on the site until it is filled in.
 */
export const profile = {
  name: 'Douglas Liao',
  githubUrl: 'https://github.com/DouglasLiao',
  linkedinUrl: 'https://www.linkedin.com/in/douglas-liao/' as string | null,
  /** Public CV in each language (public/cv/), without phone number; updated by the owner on 2026-12-29. */
  resume: {
    pt: '/cv/douglas-liao-cv-pt.pdf',
    en: '/cv/douglas-liao-cv-en.pdf'
  } as Localized | null,
  /** Not public (owner, 2026-12-21). Keep null unless the owner approves an address. */
  email: 'douglasliaozy@gmail.com',
  photo: { src: '/images/douglas-liao.jpg', width: 426, height: 426 },
  /** Source of this site, shown in the footer once the repository exists. */
  siteRepositoryUrl: null as string | null
}
