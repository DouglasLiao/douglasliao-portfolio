import { useEffect } from 'react'
import { Outlet, useParams } from 'react-router'
import { I18nProvider, isLocale, DEFAULT_LOCALE, LANG_STORAGE_KEY } from '@/i18n'
import { Layout } from '@/components/layout/Layout'
import { NotFoundPage } from '@/pages/NotFoundPage'

/** Validates the language prefix, provides translations and remembers the choice. */
export function LocaleLayout() {
  const { lang } = useParams()
  const valid = isLocale(lang)
  const locale = valid ? lang : DEFAULT_LOCALE

  useEffect(() => {
    if (!valid) return
    try {
      localStorage.setItem(LANG_STORAGE_KEY, locale)
    } catch {
      /* storage unavailable: the language still comes from the URL */
    }
  }, [valid, locale])

  return (
    <I18nProvider locale={locale}>
      <Layout>{valid ? <Outlet /> : <NotFoundPage />}</Layout>
    </I18nProvider>
  )
}

/** 404 outside any language prefix (e.g. /foo): uses the default language. */
export function RootNotFound() {
  return (
    <I18nProvider locale={DEFAULT_LOCALE}>
      <Layout>
        <NotFoundPage />
      </Layout>
    </I18nProvider>
  )
}
