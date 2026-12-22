import type { MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useI18n, LOCALES, type Locale } from '@/i18n'
import { switchLocalePath } from '@/lib/routes'
import { captureScrollAnchor } from '@/lib/scrollAnchor'

const labels = { pt: 'PT', en: 'EN' } as const
const names = { pt: 'Português', en: 'English' } as const

/**
 * Links to the same page in each language. The choice is stored by LocaleLayout.
 * The URL hash is dropped on purpose: it records the last "#section" link clicked, not where
 * the reader is now. Instead the section currently on screen is passed to ScrollManager,
 * which keeps it in place after the switch.
 */
export function LanguageSelector() {
  const { locale, t } = useI18n()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const onClick = (event: MouseEvent<HTMLAnchorElement>, target: Locale) => {
    // Let the browser handle new-tab and download gestures.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    if (target === locale) return
    void navigate(switchLocalePath(pathname, target), {
      state: { scrollAnchor: captureScrollAnchor() }
    })
  }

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
            to={switchLocalePath(pathname, l)}
            onClick={(event) => onClick(event, l)}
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
