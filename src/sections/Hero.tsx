import { Link } from 'react-router'
import { ArrowRight, Download } from 'lucide-react'
import { useI18n } from '@/i18n'
import { paths } from '@/lib/routes'
import { profile } from '@/data/profile/profile'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons'

const secondary =
  'inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-line-strong hover:bg-surface'

export function Hero() {
  const { locale, t, l } = useI18n()
  return (
    <section aria-labelledby="hero-title" className="py-16 sm:py-24">
      <div className="container-page grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <p className="text-sm font-medium tracking-wide text-accent uppercase">
            {t.hero.role} · {t.hero.specialization}
          </p>
          <h1
            id="hero-title"
            className="mt-4 font-serif text-[clamp(2.5rem,1.8rem+3.2vw,4.25rem)] leading-[1.05] font-semibold tracking-tight"
          >
            {profile.name}
          </h1>
          <p className="prose-text mt-6 text-[1.075rem] text-muted sm:text-lg">{t.hero.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={paths.section(locale, 'projects')}
              className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              {t.hero.seeProjects}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <ExternalLink href={profile.githubUrl} className={secondary} data-testid="hero-github">
              <GitHubIcon size={16} />
              {t.hero.github}
            </ExternalLink>
            {profile.linkedinUrl && (
              <ExternalLink
                href={profile.linkedinUrl}
                className={secondary}
                data-testid="hero-linkedin"
              >
                <LinkedInIcon size={16} />
                {t.hero.linkedin}
              </ExternalLink>
            )}
            {profile.resume && (
              <a
                href={l(profile.resume)}
                download=""
                type="application/pdf"
                className={secondary}
                data-testid="hero-resume"
              >
                <Download size={16} aria-hidden="true" />
                {t.contact.downloadCv}
              </a>
            )}
          </div>
        </div>
        <img
          src={profile.photo.src}
          width={profile.photo.width}
          height={profile.photo.height}
          alt={t.a11y.photoAlt}
          fetchPriority="high"
          decoding="async"
          className="order-first size-32 rounded-full border border-line object-cover sm:size-40 md:order-none md:size-64"
        />
      </div>
    </section>
  )
}
