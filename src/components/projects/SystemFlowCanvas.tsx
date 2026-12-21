import '@xyflow/react/dist/style.css'
import { Fragment, useMemo } from 'react'
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps
} from '@xyflow/react'
import {
  Cloud,
  Cog,
  Database,
  Globe,
  LayoutTemplate,
  Network,
  Radio,
  Server,
  type LucideIcon
} from 'lucide-react'
import type { EvidenceLevel, SystemMap, SystemNodeKind } from '@/types'
import { useI18n } from '@/i18n'
import { useCoarsePointer } from '@/lib/useClient'
import { pickSides, type Side } from '@/lib/systemMap'

/** Loaded lazily by SystemMapFigure, in the browser only: React Flow measures the DOM. */

interface SystemNodeData extends Record<string, unknown> {
  label: string
  detail: string
  kind: SystemNodeKind
  level?: EvidenceLevel
  levelLabel?: string
}

type SystemFlowNode = Node<SystemNodeData, 'system'>

const icons: Record<SystemNodeKind, LucideIcon> = {
  actor: Globe,
  gateway: Network,
  frontend: LayoutTemplate,
  service: Server,
  worker: Cog,
  datastore: Database,
  broker: Radio,
  external: Cloud
}

const positions: Record<Side, Position> = {
  top: Position.Top,
  right: Position.Right,
  bottom: Position.Bottom,
  left: Position.Left
}

const sides: Side[] = ['top', 'right', 'bottom', 'left']

function SystemNodeView({ data }: NodeProps<SystemFlowNode>) {
  const Icon = icons[data.kind]
  const planned = data.level === 'planned'
  return (
    <div
      className={`w-[200px] rounded-md border bg-bg px-3 py-2.5 text-left shadow-sm ${
        planned ? 'border-dashed border-line-strong opacity-60' : 'border-line-strong'
      }`}
      data-kind={data.kind}
      data-level={data.level}
    >
      {sides.map((side) => (
        <Fragment key={side}>
          <Handle
            type="target"
            id={`t-${side}`}
            position={positions[side]}
            isConnectable={false}
            className="system-handle"
          />
          <Handle
            type="source"
            id={`s-${side}`}
            position={positions[side]}
            isConnectable={false}
            className="system-handle"
          />
        </Fragment>
      ))}
      <div className="flex items-center gap-2">
        <Icon size={15} aria-hidden="true" className="shrink-0 text-accent" />
        <span className="font-mono text-[13px] leading-tight font-semibold break-words text-fg">
          {data.label}
        </span>
      </div>
      <p className="mt-1 text-[12px] leading-snug text-muted">{data.detail}</p>
      {data.levelLabel && (
        <p className="mt-1.5 text-[11px] font-medium tracking-wide text-muted uppercase">
          {data.levelLabel}
        </p>
      )}
    </div>
  )
}

const nodeTypes = { system: SystemNodeView }

export default function SystemFlowCanvas({ map }: { map: SystemMap }) {
  const { locale, t, l } = useI18n()
  const coarse = useCoarsePointer()

  // Built once per map and language: React Flow resets its state when the arrays change.
  const { nodes, edges } = useMemo(() => {
    const label = (value: SystemMap['nodes'][number]['label']) =>
      typeof value === 'string' ? value : value[locale]
    const byId = new Map(map.nodes.map((n) => [n.id, n]))

    const nodes: SystemFlowNode[] = map.nodes.map((n) => ({
      id: n.id,
      type: 'system',
      position: n.position,
      data: {
        label: label(n.label),
        detail: n.detail[locale],
        kind: n.kind,
        level: n.level,
        levelLabel:
          n.level === 'planned' || n.level === 'documented' ? t.evidence[n.level] : undefined
      }
    }))

    const edges: Edge[] = map.edges.flatMap((e) => {
      const source = byId.get(e.source)
      const target = byId.get(e.target)
      if (!source || !target) return []
      const { from, to } = pickSides(source, target)
      const planned = e.level === 'planned' || e.level === 'documented'
      return [
        {
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: `s-${from}`,
          targetHandle: `t-${to}`,
          type: 'smoothstep',
          label: e.label[locale],
          className: `system-edge system-edge--${e.mode}${planned ? ' system-edge--planned' : ''}`,
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 18,
            height: 18,
            color: 'var(--c-muted)'
          },
          labelBgPadding: [6, 3] as [number, number],
          labelBgBorderRadius: 4
        }
      ]
    })
    return { nodes, edges }
  }, [map, locale, t])

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.16 }}
      minZoom={0.2}
      maxZoom={1.6}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      nodesFocusable={false}
      edgesFocusable={false}
      panOnDrag={!coarse}
      zoomOnScroll={false}
      zoomOnPinch
      zoomOnDoubleClick={false}
      preventScrolling={false}
      ariaLabelConfig={{
        'controls.ariaLabel': t.system.controls,
        'controls.zoomIn.ariaLabel': t.system.zoomIn,
        'controls.zoomOut.ariaLabel': t.system.zoomOut,
        'controls.fitView.ariaLabel': t.system.fitView,
        'node.a11yDescription.default': t.system.nodeDescription,
        'edge.a11yDescription.default': t.system.edgeDescription
      }}
    >
      <Background gap={22} size={1} />
      <Controls showInteractive={false} position="bottom-right" />
      <span className="sr-only">{l(map.caption)}</span>
    </ReactFlow>
  )
}
