import type { Project, ProjectSlug } from '@/types'
import { bemfarma } from './bemfarma'
import { quitto } from './quitto'
import { sentinela } from './sentinela'
import { networkLearn } from './network-learn'

export const projects: readonly Project[] = [bemfarma, quitto, sentinela, networkLearn]

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function isProjectSlug(slug: string): slug is ProjectSlug {
  return projects.some((p) => p.slug === slug)
}

export function repositoryUrl(project: Project): string {
  const { owner, name } = project.repository
  return `https://github.com/${owner}/${name}`
}

/** Link to a file or folder in the source repository, so every claim can be checked. */
export function sourceUrl(project: Project, path: string): string {
  const { branch } = project.repository
  const kind = /\.[a-z0-9]+$/i.test(path) ? 'blob' : 'tree'
  return `${repositoryUrl(project)}/${kind}/${branch}/${path}`
}
