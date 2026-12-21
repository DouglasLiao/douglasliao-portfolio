import { Link } from 'react-router'
import { useI18n } from '@/i18n'
import { paths } from '@/lib/routes'

export function NotFoundPage() {
  const { locale, t } = useI18n()
  return (
    <div className="container-page py-24 sm:py-32" data-testid="not-found">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2rem,1.6rem+1.8vw,3rem)] font-semibold tracking-tight">
        {t.notFound.title}
      </h1>
      <p className="mt-4 text-muted">{t.notFound.text}</p>
      <Link to={paths.home(locale)} className="link mt-8 inline-block">
        {t.notFound.back}
      </Link>
    </div>
  )
}
