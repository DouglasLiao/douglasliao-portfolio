import { Link, useLocation } from 'react-router'
import { useI18n, LOCALES } from '@/i18n'
import { switchLocalePath } from '@/lib/routes'

const labels = { pt: 'PT', en: 'EN' } as const
const names = { pt: 'Português', en: 'English' } as const

/** Links to the same page in each language. The choice is stored by LocaleLayout. */
export function LanguageSelector() {
  const { locale, t } = useI18n()
  const { pathname, hash } = useLocation()
  return (
    <nav
      aria-label={t.a11y.language}
      className="flex items-center rounded-md border border-line p-0.5 text-sm"
    >
      {LOCALES.map((l) => {
        const active = l === locale
        return (
          <Link
            key={l}
            to={switchLocalePath(pathname, l) + hash}
            hrefLang={l === 'pt' ? 'pt-BR' : 'en'}
            lang={l === 'pt' ? 'pt-BR' : 'en'}
            aria-current={active ? 'true' : undefined}
            className={`rounded px-2 py-1 font-medium leading-5 transition-colors ${
              active ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            {labels[l]}
            <span className="sr-only"> {names[l]}</span>
          </Link>
        )
      })}
    </nav>
  )
}
