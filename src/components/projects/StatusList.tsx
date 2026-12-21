import { ArrowUpRight } from 'lucide-react'
import type { Project, StatusItem } from '@/types'
import { useI18n } from '@/i18n'
import { sourceUrl } from '@/data/projects'
import { EvidenceBadge } from '@/components/ui/EvidenceBadge'
import { ExternalLink } from '@/components/ui/ExternalLink'

/** Claims with their evidence level and a link to the file that supports them. */
export function StatusList({ project, items }: { project: Project; items: StatusItem[] }) {
  const { t, l } = useI18n()
  return (
    <ul className="divide-y divide-line rounded-lg border border-line">
      {items.map((item) => (
        <li
          key={item.label.en}
          className="flex flex-col gap-2 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
        >
          <div className="min-w-0">
            <p>{l(item.label)}</p>
            {item.source && (
              <ExternalLink
                href={sourceUrl(project, item.source.path)}
                className="mt-1 inline-flex max-w-full items-center gap-1 font-mono text-xs text-muted hover:text-accent"
              >
                <span className="sr-only">{t.caseStudy.source}: </span>
                <span className="truncate">{item.source.path}</span>
                <ArrowUpRight size={12} aria-hidden="true" className="shrink-0" />
              </ExternalLink>
            )}
          </div>
          <EvidenceBadge level={item.level} />
        </li>
      ))}
    </ul>
  )
}
