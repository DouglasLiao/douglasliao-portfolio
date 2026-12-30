import { describe, expect, it } from 'vitest'
import { projects, getProject, repositoryUrl, sourceUrl } from '@/data/projects'
import { validateProject } from '@/data/projects/validate'

function projectOrFail(slug: string) {
  const project = getProject(slug)
  if (!project) throw new Error(`Unknown project ${slug}`)
  return project
}

describe('project data', () => {
  it('contains the four showcased projects in order', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'bemfarma',
      'quitto',
      'sentinela',
      'network-learn'
    ])
  })

  it.each(projects.map((p) => [p.slug, p] as const))(
    '%s passes content validation',
    (_, project) => {
      expect(validateProject(project)).toEqual([])
    }
  )

  it('points at the public repositories', () => {
    expect(projects.map(repositoryUrl)).toEqual([
      'https://github.com/DouglasLiao/bemfarma',
      'https://github.com/DouglasLiao/quitto',
      'https://github.com/DouglasLiao/sentinela',
      'https://github.com/DouglasLiao/network-learn'
    ])
  })

  it('builds blob links for files and tree links for folders on the right branch', () => {
    const bemfarma = projectOrFail('bemfarma')
    expect(sourceUrl(bemfarma, 'docs/adr/0005-inventory-fefo-concurrency.md')).toBe(
      'https://github.com/DouglasLiao/bemfarma/blob/master/docs/adr/0005-inventory-fefo-concurrency.md'
    )
    expect(sourceUrl(projectOrFail('quitto'), 'payroll-frontend')).toBe(
      'https://github.com/DouglasLiao/quitto/tree/main/payroll-frontend'
    )
  })

  it('never marks anything as runtime-verified without the owner doing so', () => {
    const levels = projects.flatMap((p) =>
      [...p.features, ...p.testing.items, ...p.status.items].map((i) => i.level)
    )
    expect(levels).not.toContain('verified')
  })

  it('keeps unfinished Sentinela capabilities marked as planned', () => {
    const sentinela = projectOrFail('sentinela')
    const agent = sentinela.features.find((f) => f.label.en.startsWith('AI agent'))
    expect(agent?.level).toBe('planned')
  })

  it('rejects content with missing translations', () => {
    const broken = { ...projectOrFail('quitto'), overview: { pt: 'x', en: ' ' } }
    expect(validateProject(broken)).toContain('quitto.overview is empty in en')
  })
})
