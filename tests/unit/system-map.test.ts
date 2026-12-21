import { describe, expect, it } from 'vitest'
import type { SystemEdge, SystemNode } from '@/types'
import { pickSides, validateSystemMap } from '@/lib/systemMap'
import { projects } from '@/data/projects'

const node = (id: string, x: number, y: number): SystemNode => ({
  id,
  label: id,
  kind: 'service',
  detail: { pt: id, en: id },
  position: { x, y }
})

const edge = (id: string, source: string, target: string): SystemEdge => ({
  id,
  source,
  target,
  label: { pt: id, en: id },
  mode: 'sync',
  level: 'implemented'
})

describe('pickSides', () => {
  it('connects horizontal neighbours side to side', () => {
    expect(pickSides(node('a', 0, 0), node('b', 300, 50))).toEqual({ from: 'right', to: 'left' })
    expect(pickSides(node('a', 300, 0), node('b', 0, 0))).toEqual({ from: 'left', to: 'right' })
  })

  it('connects vertical neighbours top to bottom', () => {
    expect(pickSides(node('a', 0, 0), node('b', 50, 300))).toEqual({ from: 'bottom', to: 'top' })
    expect(pickSides(node('a', 0, 300), node('b', 0, 0))).toEqual({ from: 'top', to: 'bottom' })
  })
})

describe('validateSystemMap', () => {
  it('accepts a connected map', () => {
    expect(validateSystemMap([node('a', 0, 0), node('b', 1, 0)], [edge('e', 'a', 'b')])).toEqual([])
  })

  it('reports unknown endpoints, duplicates, self-loops and isolated nodes', () => {
    const problems = validateSystemMap(
      [node('a', 0, 0), node('a', 0, 0), node('lonely', 0, 0)],
      [edge('e', 'a', 'ghost'), edge('e', 'a', 'a')]
    )
    expect(problems).toEqual(
      expect.arrayContaining([
        'duplicate node id a',
        'duplicate edge id e',
        'edge e has unknown target ghost',
        'edge e connects a node to itself',
        'node lonely has no connection'
      ])
    )
  })
})

describe('project system maps', () => {
  it.each(projects.map((p) => [p.slug, p.architecture.system] as const))(
    '%s is a valid, connected map',
    (_, system) => {
      expect(system.nodes.length).toBeGreaterThanOrEqual(5)
      expect(validateSystemMap(system.nodes, system.edges)).toEqual([])
    }
  )

  it('keeps Sentinela’s agent, approval and execution path planned', () => {
    const sentinela = projects.find((p) => p.slug === 'sentinela')?.architecture.system
    const planned = sentinela?.edges.filter((e) => e.level === 'planned').map((e) => e.id)
    expect(planned).toEqual(
      expect.arrayContaining(['worker-agent', 'agent-ops', 'human-api', 'executor-ops'])
    )
  })

  it('never places two boxes on the same spot', () => {
    for (const project of projects) {
      const spots = project.architecture.system.nodes.map((n) => `${n.position.x},${n.position.y}`)
      expect(new Set(spots).size).toBe(spots.length)
    }
  })
})
