import { useI18n } from '@/i18n'
import { projects } from '@/data/projects'
import { Section } from '@/components/ui/Section'
import { ProjectCard } from '@/components/projects/ProjectCard'

export function Projects() {
  const { t } = useI18n()
  return (
    <Section id="projects" title={t.projects.title} intro={t.projects.intro}>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
