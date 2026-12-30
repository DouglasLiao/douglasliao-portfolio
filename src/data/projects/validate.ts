import { LOCALES, type Localized, type Project } from '@/types'
import { validateSystemMap } from '@/lib/systemMap'

/** Returns human-readable problems found in a project's content. Used by tests. */
export function validateProject(project: Project): string[] {
  const problems: string[] = []
  const where = (field: string) => `${project.slug}.${field}`

  const checkText = (value: Localized, field: string) => {
    for (const locale of LOCALES) {
      if (!value[locale]?.trim()) problems.push(`${where(field)} is empty in ${locale}`)
    }
  }
  const checkList = (value: Localized<string[]>, field: string) => {
    const sizes = LOCALES.map((l) => value[l].length)
    if (sizes.some((n) => n === 0)) problems.push(`${where(field)} has an empty list`)
    if (new Set(sizes).size > 1) problems.push(`${where(field)} has different lengths per locale`)
    LOCALES.forEach((l) =>
      value[l].forEach((s, i) => !s.trim() && problems.push(`${where(field)}[${i}] empty in ${l}`))
    )
  }

  checkText(project.category, 'category')
  checkText(project.tagline, 'tagline')
  if (project.progress) checkText(project.progress, 'progress')
  checkText(project.overview, 'overview')
  checkText(project.problem, 'problem')
  checkText(project.architecture.summary, 'architecture.summary')
  checkText(project.testing.summary, 'testing.summary')
  checkText(project.status.summary, 'status.summary')
  checkList(project.objectives, 'objectives')
  checkList(project.challenges, 'challenges')
  checkList(project.future, 'future')

  if (project.cardTechnologies.length === 0) problems.push(`${where('cardTechnologies')} is empty`)
  if (project.stack.length === 0) problems.push(`${where('stack')} is empty`)
  if (project.decisions.length === 0) problems.push(`${where('decisions')} is empty`)

  project.decisions.forEach((d, i) => {
    checkText(d.title, `decisions[${i}].title`)
    checkText(d.context, `decisions[${i}].context`)
    checkText(d.decision, `decisions[${i}].decision`)
    checkText(d.tradeoff, `decisions[${i}].tradeoff`)
  })

  const items = [...project.features, ...project.testing.items, ...project.status.items]
  items.forEach((item, i) => {
    checkText(item.label, `statusItem[${i}]`)
    if (!item.source) problems.push(`${where(`statusItem[${i}]`)} has no source reference`)
    if (item.source?.path.startsWith('/'))
      problems.push(`${where(`statusItem[${i}]`)} source must be relative`)
  })

  project.architecture.diagrams.forEach((d, i) => {
    checkText(d.title, `diagrams[${i}].title`)
    checkText(d.caption, `diagrams[${i}].caption`)
    if (d.steps.length < 2) problems.push(`${where(`diagrams[${i}]`)} needs at least two steps`)
    d.steps.forEach(
      (s, j) =>
        typeof s.label !== 'string' && checkText(s.label, `diagrams[${i}].steps[${j}].label`)
    )
  })

  project.architecture.flows?.forEach((flow, i) => {
    checkText(flow.title, `flows[${i}].title`)
    checkText(flow.map.caption, `flows[${i}].caption`)
    flow.map.nodes.forEach((n) => {
      checkText(n.detail, `flows[${i}].nodes.${n.id}.detail`)
      if (typeof n.label !== 'string') checkText(n.label, `flows[${i}].nodes.${n.id}.label`)
    })
    flow.map.edges.forEach((e) => checkText(e.label, `flows[${i}].edges.${e.id}.label`))
    validateSystemMap(flow.map.nodes, flow.map.edges).forEach((p) =>
      problems.push(where(`flows[${i}]: ${p}`))
    )
  })

  const system = project.architecture.system
  checkText(system.caption, 'system.caption')
  system.nodes.forEach((n) => {
    checkText(n.detail, `system.nodes.${n.id}.detail`)
    if (typeof n.label !== 'string') checkText(n.label, `system.nodes.${n.id}.label`)
  })
  system.edges.forEach((e) => checkText(e.label, `system.edges.${e.id}.label`))
  validateSystemMap(system.nodes, system.edges).forEach((p) => problems.push(where(`system: ${p}`)))

  return problems
}
