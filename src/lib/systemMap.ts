import type { SystemEdge, SystemNode } from '@/types'

export type Side = 'top' | 'right' | 'bottom' | 'left'

/**
 * Chooses which sides of two boxes an edge leaves and enters, from their positions:
 * mostly-horizontal neighbours connect side to side, the rest top to bottom.
 */
export function pickSides(source: SystemNode, target: SystemNode): { from: Side; to: Side } {
  const dx = target.position.x - source.position.x
  const dy = target.position.y - source.position.y
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? { from: 'right', to: 'left' } : { from: 'left', to: 'right' }
  }
  return dy >= 0 ? { from: 'bottom', to: 'top' } : { from: 'top', to: 'bottom' }
}

/** Problems in a system map: unknown endpoints, duplicate ids, self-loops. */
export function validateSystemMap(nodes: SystemNode[], edges: SystemEdge[]): string[] {
  const problems: string[] = []
  const ids = new Set<string>()
  for (const node of nodes) {
    if (ids.has(node.id)) problems.push(`duplicate node id ${node.id}`)
    ids.add(node.id)
  }
  const edgeIds = new Set<string>()
  for (const edge of edges) {
    if (edgeIds.has(edge.id)) problems.push(`duplicate edge id ${edge.id}`)
    edgeIds.add(edge.id)
    if (!ids.has(edge.source)) problems.push(`edge ${edge.id} has unknown source ${edge.source}`)
    if (!ids.has(edge.target)) problems.push(`edge ${edge.id} has unknown target ${edge.target}`)
    if (edge.source === edge.target) problems.push(`edge ${edge.id} connects a node to itself`)
  }
  for (const node of nodes) {
    if (!edges.some((e) => e.source === node.id || e.target === node.id)) {
      problems.push(`node ${node.id} has no connection`)
    }
  }
  return problems
}
