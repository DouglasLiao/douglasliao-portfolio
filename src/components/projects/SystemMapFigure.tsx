import { lazy, Suspense } from 'react'
import type { SystemMap } from '@/types'
import { useI18n } from '@/i18n'
import { useCoarsePointer, useIsClient } from '@/lib/useClient'
import { EvidenceBadge } from '@/components/ui/EvidenceBadge'

// React Flow (~87 kB gzipped with its CSS) is only downloaded on case-study pages, in the browser.
const SystemFlowCanvas = lazy(() => import('./SystemFlowCanvas'))

function Placeholder({ text }: { text: string }) {
  return <div className="flex h-full items-center justify-center text-sm text-muted">{text}</div>
}

/**
 * Interactive map of how a system's parts communicate. The canvas is decorative for
 * assistive technology; the same information is in the text list below it, which is also
 * prerendered so search engines and no-JS readers get it.
 */
export function SystemMapFigure({
  map,
  titleId,
  testId = 'system-map'
}: {
  map: SystemMap
  titleId: string
  testId?: string
}) {
  const { t, l } = useI18n()
  const isClient = useIsClient()
  const coarse = useCoarsePointer()
  const name = (id: string) => {
    const node = map.nodes.find((n) => n.id === id)
    if (!node) return id
    return typeof node.label === 'string' ? node.label : l(node.label)
  }

  return (
    <figure aria-labelledby={titleId} data-testid={testId}>
      <p className="prose-text text-muted">{l(map.caption)}</p>

      <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
        <li className="flex items-center gap-2">
          <svg width="28" height="8" aria-hidden="true">
            <line x1="0" y1="4" x2="28" y2="4" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          {t.system.sync}
        </li>
        <li className="flex items-center gap-2">
          <svg width="28" height="8" aria-hidden="true">
            <line
              x1="0"
              y1="4"
              x2="28"
              y2="4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
          </svg>
          {t.system.async}
        </li>
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-6 rounded-sm border border-dashed border-line-strong opacity-60"
          />
          {t.system.planned}
        </li>
      </ul>

      <div
        className="system-flow mt-4 h-[440px] overflow-hidden rounded-lg border border-line bg-surface sm:h-[520px]"
        role="group"
        aria-label={t.system.canvasLabel}
      >
        {isClient ? (
          <Suspense fallback={<Placeholder text={t.system.loading} />}>
            <SystemFlowCanvas map={map} />
          </Suspense>
        ) : (
          <Placeholder text={t.system.loading} />
        )}
      </div>
      <p className="mt-2 text-xs text-muted">{coarse ? t.system.hintTouch : t.system.hint}</p>

      <details className="mt-4 rounded-md border border-line px-4 py-3 text-sm">
        <summary className="cursor-pointer font-medium">{t.system.asText}</summary>
        <ul className="mt-3 space-y-2.5" data-testid="system-map-text">
          {map.edges.map((edge) => (
            <li key={edge.id} className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-3">
              <span className="min-w-0 flex-1">
                <span className="font-medium">{name(edge.source)}</span>
                <span aria-hidden="true"> → </span>
                <span className="sr-only"> {t.system.to} </span>
                <span className="font-medium">{name(edge.target)}</span>
                <span className="text-muted">
                  {' '}
                  · {l(edge.label)} ({edge.mode === 'sync' ? t.system.sync : t.system.async})
                </span>
              </span>
              <EvidenceBadge level={edge.level} />
            </li>
          ))}
        </ul>
      </details>
    </figure>
  )
}
