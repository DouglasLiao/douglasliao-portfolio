import { useI18n } from '@/i18n'
import { Section } from '@/components/ui/Section'

export function About() {
  const { t } = useI18n()
  return (
    <Section id="about" title={t.about.title}>
      <div className="prose-text space-y-5 text-[1.05rem]">
        {t.about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  )
}
