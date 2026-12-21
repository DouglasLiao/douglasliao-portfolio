import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/types'
import { useI18n } from '@/i18n'
import { paths } from '@/lib/routes'
import { repositoryUrl } from '@/data/projects'
import { TechBadge } from '@/components/ui/Badge'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { ProgressNote } from './ProgressNote'

export function ProjectCard({
  project,
  headingLevel = 3
}: {
  project: Project
  headingLevel?: 2 | 3
}) {
  const { locale, t, l } = useI18n()
  const Heading = `h${headingLevel}` as const
  const titleId = `project-${project.slug}-title`
  return (
    <article
      aria-labelledby={titleId}
      className="group flex h-full flex-col rounded-lg border border-line bg-bg p-6 transition-colors hover:border-line-strong"
      data-testid={`project-card-${project.slug}`}
    >
      <p className="text-xs font-medium tracking-wide text-muted uppercase">
        {l(project.category)}
      </p>
      <Heading id={titleId} className="mt-2 font-serif text-2xl font-semibold tracking-tight">
        {project.name}
      </Heading>
      <p className="mt-3 text-muted">{l(project.tagline)}</p>
      <ProgressNote project={project} compact />
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.caseStudy.stack}>
        {project.cardTechnologies.map((tech) => (
          <li key={tech}>
            <TechBadge>{tech}</TechBadge>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-medium">
        <Link
          to={paths.project(locale, project.slug)}
          className="inline-flex items-center gap-1.5 text-accent hover:underline"
        >
          {t.projects.caseStudy}
          <span className="sr-only">: {project.name}</span>
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
        <ExternalLink
          href={repositoryUrl(project)}
          className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
        >
          <GitHubIcon size={15} />
          {t.projects.repository}
          <span className="sr-only">: {project.name}</span>
        </ExternalLink>
      </div>
    </article>
  )
}
