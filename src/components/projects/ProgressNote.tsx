import type { Project } from '@/types'
import { useI18n } from '@/i18n'

/** "In progress" tag plus what exists today, for projects that are not finished. */
export function ProgressNote({
  project,
  compact = false
}: {
  project: Project
  compact?: boolean
}) {
  const { t, l } = useI18n()
  if (!project.progress) return null
  return (
    <p
      className={`${compact ? 'mt-3 text-sm' : 'mt-4'} text-muted`}
      data-testid={`progress-${project.slug}`}
    >
      <span className="mr-2 inline-flex items-center gap-1.5 rounded-full border border-warn/40 px-2 align-[0.1em] text-xs leading-5 font-medium whitespace-nowrap text-warn">
        <span aria-hidden="true">◐</span>
        {t.projects.inProgress}
      </span>
      {l(project.progress)}
    </p>
  )
}
