import { useI18n } from '@/i18n'
import { profile } from '@/data/profile/profile'
import { ExternalLink } from '@/components/ui/ExternalLink'

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-line py-10 text-sm text-muted">
      <div className="container-page flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        {profile.siteRepositoryUrl && (
          <p>
            {t.footer.builtWith}{' '}
            <ExternalLink href={profile.siteRepositoryUrl} className="link">
              {t.footer.source}
            </ExternalLink>
          </p>
        )}
      </div>
    </footer>
  )
}
