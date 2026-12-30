import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useI18n } from '@/i18n'
import { paths } from '@/lib/routes'
import { getProject, projects, repositoryUrl, sourceUrl } from '@/data/projects'
import type { EvidenceLevel } from '@/types'
import { TechBadge } from '@/components/ui/Badge'
import { EvidenceBadge } from '@/components/ui/EvidenceBadge'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram'
import { StatusList } from '@/components/projects/StatusList'
import { SystemMapFigure } from '@/components/projects/SystemMapFigure'
import { ProgressNote } from '@/components/projects/ProgressNote'
import { NotFoundPage } from './NotFoundPage'

function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-line pt-10"
    >
      <h2 id={`${id}-title`} className="font-serif text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="prose-text list-disc space-y-2 pl-5 marker:text-line-strong">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

const LEVELS: EvidenceLevel[] = ['implemented', 'documented', 'planned']

export function ProjectDetailsPage() {
  const { slug } = useParams()
  const { locale, t, l } = useI18n()
  const project = getProject(slug)
  if (!project) return <NotFoundPage />

  const c = t.caseStudy
  const toc = [
    ['overview', c.overview],
    ['problem', c.problem],
    ['objectives', c.objectives],
    ['architecture', c.architecture],
    ['stack', c.stack],
    ['features', c.features],
    ['decisions', c.decisions],
    ['challenges', c.challenges],
    ['testing', c.testing],
    ['status', c.status],
    ['future', c.future],
    ['repository', c.repository]
  ] as const
  const others = projects.filter((p) => p.slug !== project.slug)

  return (
    <article className="container-page py-12 sm:py-16" data-testid={`case-study-${project.slug}`}>
      <nav aria-label={t.a11y.breadcrumb} className="text-sm">
        <Link
          to={paths.projects(locale)}
          className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {c.backToProjects}
        </Link>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-medium tracking-wide text-accent uppercase">
          {l(project.category)}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.25rem,1.7rem+2.6vw,3.75rem)] leading-[1.05] font-semibold tracking-tight">
          {project.name}
        </h1>
        <p className="mt-5 text-lg text-muted">{l(project.tagline)}</p>
        <ProgressNote project={project} />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ExternalLink
            href={repositoryUrl(project)}
            className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-medium hover:border-line-strong hover:bg-surface"
          >
            <GitHubIcon size={16} />
            {c.repository}
          </ExternalLink>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label={c.contents} className="sticky top-24 text-sm">
            <p className="font-semibold">{c.contents}</p>
            <ol className="mt-3 space-y-1.5 border-l border-line">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="-ml-px block border-l border-transparent pl-3 text-muted hover:border-fg hover:text-fg"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-12">
          <CaseSection id="overview" title={c.overview}>
            <p className="prose-text">{l(project.overview)}</p>
          </CaseSection>

          <CaseSection id="problem" title={c.problem}>
            <p className="prose-text">{l(project.problem)}</p>
          </CaseSection>

          <CaseSection id="objectives" title={c.objectives}>
            <List items={l(project.objectives)} />
          </CaseSection>

          <CaseSection id="architecture" title={c.architecture}>
            <p className="prose-text">{l(project.architecture.summary)}</p>
            <h3 id="system-map-title" className="mt-10 font-serif text-xl font-semibold">
              {t.system.title}
            </h3>
            <div className="mt-3">
              <SystemMapFigure map={project.architecture.system} titleId="system-map-title" />
            </div>
            {project.architecture.flows?.map((flow, i) => (
              <section key={flow.title.en} aria-labelledby={`flow-map-title-${i}`}>
                <h3 id={`flow-map-title-${i}`} className="mt-10 font-serif text-xl font-semibold">
                  {l(flow.title)}
                </h3>
                <div className="mt-3">
                  <SystemMapFigure
                    map={flow.map}
                    titleId={`flow-map-title-${i}`}
                    testId={`flow-map-${i}`}
                  />
                </div>
              </section>
            ))}
            <div className="mt-8 space-y-6">
              {project.architecture.diagrams.map((d) => (
                <ArchitectureDiagram key={d.title.en} diagram={d} />
              ))}
            </div>
          </CaseSection>

          <CaseSection id="stack" title={c.stack}>
            <dl className="grid gap-6 sm:grid-cols-2">
              {project.stack.map((group) => (
                <div key={group.label.en}>
                  <dt className="text-sm font-semibold">{l(group.label)}</dt>
                  <dd className="mt-2">
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item}>
                          <TechBadge>{item}</TechBadge>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </CaseSection>

          <CaseSection id="features" title={c.features}>
            <EvidenceLegend />
            <div className="mt-5">
              <StatusList project={project} items={project.features} />
            </div>
          </CaseSection>

          <CaseSection id="decisions" title={c.decisions}>
            <div className="space-y-6">
              {project.decisions.map((d) => (
                <div key={d.title.en} className="rounded-lg border border-line p-5 sm:p-6">
                  <h3 className="font-semibold">{l(d.title)}</h3>
                  <dl className="mt-4 space-y-3 text-[0.97rem]">
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                        {c.context}
                      </dt>
                      <dd className="mt-1">{l(d.context)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                        {c.decision}
                      </dt>
                      <dd className="mt-1">{l(d.decision)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                        {c.tradeoff}
                      </dt>
                      <dd className="mt-1">{l(d.tradeoff)}</dd>
                    </div>
                  </dl>
                  {d.source && (
                    <ExternalLink
                      href={sourceUrl(project, d.source.path)}
                      className="mt-4 inline-flex max-w-full items-center gap-1 font-mono text-xs text-muted hover:text-accent"
                    >
                      <span className="sr-only">{c.source}: </span>
                      <span className="truncate">{d.source.path}</span>
                      <ArrowUpRight size={12} aria-hidden="true" className="shrink-0" />
                    </ExternalLink>
                  )}
                </div>
              ))}
            </div>
          </CaseSection>

          <CaseSection id="challenges" title={c.challenges}>
            <List items={l(project.challenges)} />
          </CaseSection>

          <CaseSection id="testing" title={c.testing}>
            <p className="prose-text">{l(project.testing.summary)}</p>
            <div className="mt-6">
              <StatusList project={project} items={project.testing.items} />
            </div>
          </CaseSection>

          <CaseSection id="status" title={c.status}>
            <p className="prose-text">{l(project.status.summary)}</p>
            <div className="mt-6">
              <StatusList project={project} items={project.status.items} />
            </div>
          </CaseSection>

          <CaseSection id="future" title={c.future}>
            <List items={l(project.future)} />
          </CaseSection>

          <CaseSection id="repository" title={c.repository}>
            <p className="prose-text">{c.repositoryText}</p>
            <ExternalLink
              href={repositoryUrl(project)}
              className="link mt-3 inline-flex items-center gap-2 font-mono text-sm"
            >
              {repositoryUrl(project).replace('https://', '')}
            </ExternalLink>
          </CaseSection>

          <nav aria-label={c.otherProjects} className="border-t border-line pt-10">
            <p className="text-sm font-semibold">{c.otherProjects}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={paths.project(locale, p.slug)}
                    className="group flex items-center justify-between rounded-lg border border-line p-4 hover:border-line-strong hover:bg-surface"
                  >
                    <span>
                      <span className="block font-semibold">{p.name}</span>
                      <span className="block text-sm text-muted">{l(p.category)}</span>
                    </span>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="text-muted transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </article>
  )
}

function EvidenceLegend() {
  const { t } = useI18n()
  return (
    <div className="rounded-md bg-surface p-4 text-sm">
      <p className="sr-only">{t.caseStudy.legend}</p>
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((level) => (
          <EvidenceBadge key={level} level={level} />
        ))}
      </div>
      <p className="mt-3 text-muted">{t.evidence.legendText}</p>
    </div>
  )
}
