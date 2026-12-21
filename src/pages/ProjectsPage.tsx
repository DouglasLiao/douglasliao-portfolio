import { useI18n } from '@/i18n'
import { projects } from '@/data/projects'
import { ProjectCard } from '@/components/projects/ProjectCard'

export function ProjectsPage() {
  const { t } = useI18n()
  return (
    <div className="container-page py-16 sm:py-20">
      <h1 className="font-serif text-[clamp(2rem,1.6rem+1.8vw,3rem)] font-semibold tracking-tight">
        {t.projects.title}
      </h1>
      <p className="prose-text mt-4 text-muted">{t.projects.intro}</p>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} headingLevel={2} />
          </li>
        ))}
      </ul>
    </div>
  )
}
