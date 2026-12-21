import { FileText, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { useI18n } from '@/i18n'
import { profile } from '@/data/profile/profile'
import { Section } from '@/components/ui/Section'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'

interface Channel {
  id: string
  label: string
  value: string
  href: string
  icon: ReactNode
  external: boolean
}

export function Contact() {
  const { t } = useI18n()
  const candidates: (Channel | null)[] = [
    profile.email
      ? {
          id: 'email',
          label: t.contact.email,
          value: profile.email,
          href: `mailto:${profile.email}`,
          icon: <Mail size={18} aria-hidden="true" />,
          external: false
        }
      : null,
    {
      id: 'github',
      label: 'GitHub',
      value: profile.githubUrl.replace('https://', ''),
      href: profile.githubUrl,
      icon: <GitHubIcon />,
      external: true
    },
    profile.linkedinUrl
      ? {
          id: 'linkedin',
          label: 'LinkedIn',
          value: profile.linkedinUrl.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''),
          href: profile.linkedinUrl,
          icon: <LinkedInIcon />,
          external: true
        }
      : null,
    profile.resumeUrl
      ? {
          id: 'resume',
          label: t.hero.resume,
          value: 'PDF',
          href: profile.resumeUrl,
          icon: <FileText size={18} aria-hidden="true" />,
          external: true
        }
      : null
  ]
  const channels = candidates.filter((c): c is Channel => c !== null)

  return (
    <Section id="contact" title={t.contact.title} intro={t.contact.text}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:max-w-3xl">
        {channels.map((c) => {
          const content = (
            <>
              <span className="text-muted">{c.icon}</span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{c.label}</span>
                <span className="block truncate font-medium">{c.value}</span>
              </span>
            </>
          )
          const cls =
            'flex items-center gap-4 rounded-lg border border-line p-4 transition-colors hover:border-line-strong hover:bg-surface'
          return (
            <li key={c.id}>
              {c.external ? (
                <ExternalLink href={c.href} className={cls} data-testid={`contact-${c.id}`}>
                  {content}
                </ExternalLink>
              ) : (
                <a href={c.href} className={cls} data-testid={`contact-${c.id}`}>
                  {content}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
