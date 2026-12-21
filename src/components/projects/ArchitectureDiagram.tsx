import { ArrowDown } from 'lucide-react'
import type { Diagram } from '@/types'
import { useI18n } from '@/i18n'
import { EvidenceBadge } from '@/components/ui/EvidenceBadge'

/**
 * A numbered flow: a grid read left to right on wider screens, an arrowed list on phones.
 * Built from real text (not an image) so it stays readable, translatable and accessible.
 */
export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const { l } = useI18n()
  return (
    <figure className="rounded-lg border border-line bg-surface p-4 sm:p-6">
      <figcaption className="mb-5">
        <span className="block font-semibold">{l(diagram.title)}</span>
        <span className="mt-1 block text-sm text-muted">{l(diagram.caption)}</span>
      </figcaption>
      <ol className="flex flex-col sm:grid sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
        {diagram.steps.map((step, i) => {
          const label = typeof step.label === 'string' ? step.label : l(step.label)
          return (
            <li key={label} className="flex flex-col items-stretch">
              <div
                className={`h-full rounded-md border bg-bg px-3.5 py-3 ${
                  step.level === 'planned' ? 'border-dashed border-line-strong' : 'border-line'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-sm font-semibold break-words">{label}</span>
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-snug text-muted">{l(step.detail)}</p>
                {step.level && (
                  <div className="mt-2">
                    <EvidenceBadge level={step.level} />
                  </div>
                )}
              </div>
              {i < diagram.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="flex justify-center py-1.5 text-line-strong sm:hidden"
                >
                  <ArrowDown size={18} />
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
