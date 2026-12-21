import { useI18n } from '@/i18n'
import { formatMonth } from '@/lib/date'
import { education, experience } from '@/data/experience/experience'
import { Section } from '@/components/ui/Section'
import { TechBadge } from '@/components/ui/Badge'

/** Professional employment only. Renders nothing until confirmed entries exist. */
export function Experience() {
  const { locale, t, l } = useI18n()
  if (experience.length === 0) return null
  const until = (end: string | null) => (end ? formatMonth(end, locale) : t.experience.current)
  const period = (start: string | undefined, end: string | null) =>
    start ? `${formatMonth(start, locale)} – ${until(end)}` : until(end)

  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="space-y-10">
        {experience.map((job) => (
          <li
            key={`${job.organization}-${job.start}`}
            className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8"
          >
            <p className="text-sm text-muted">{period(job.start, job.end)}</p>
            <div>
              <h3 className="font-semibold">
                {l(job.role)} · {job.organization}
              </h3>
              {job.location && <p className="text-sm text-muted">{l(job.location)}</p>}
              {job.summary && <p className="mt-1 text-muted">{l(job.summary)}</p>}
              <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-line-strong">
                {l(job.responsibilities).map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {job.technologies.map((tech) => (
                  <li key={tech}>
                    <TechBadge>{tech}</TechBadge>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      {education.length > 0 && (
        <>
          <h3 className="mt-14 font-serif text-xl font-semibold">{t.experience.education}</h3>
          <ul className="mt-5 space-y-4">
            {education.map((e) => (
              <li key={e.institution} className="grid gap-1 md:grid-cols-[12rem_1fr] md:gap-8">
                <p className="text-sm text-muted">{period(e.start, e.end)}</p>
                <p>
                  {l(e.degree)} · {e.institution}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
