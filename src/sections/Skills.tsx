import { useI18n } from '@/i18n'
import { skillGroups } from '@/data/skills/skills'
import { Section } from '@/components/ui/Section'
import { TechBadge } from '@/components/ui/Badge'

export function Skills() {
  const { t, l } = useI18n()
  return (
    <Section id="skills" title={t.skills.title} intro={t.skills.intro}>
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <dt className="text-sm font-semibold">{l(group.label)}</dt>
            <dd className="mt-3">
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
    </Section>
  )
}
