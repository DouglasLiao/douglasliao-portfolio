/**
 * Professional profile. Only confirmed information goes here (docs/CONTENT_POLICY.md).
 * A `null` link is hidden everywhere on the site until it is filled in.
 */
export const profile = {
  name: 'Douglas Liao',
  githubUrl: 'https://github.com/DouglasLiao',
  linkedinUrl: 'https://www.linkedin.com/in/douglas-liao/' as string | null,
  /** TODO(owner): add a PDF to public/ and point to it, e.g. /resume-douglas-liao.pdf */
  resumeUrl: null as string | null,
  /** TODO(owner): confirm which address may be public. */
  email: null as string | null,
  photo: { src: '/images/douglas-liao.jpg', width: 426, height: 426 },
  /** Source of this site, shown in the footer once the repository exists. */
  siteRepositoryUrl: null as string | null
}
