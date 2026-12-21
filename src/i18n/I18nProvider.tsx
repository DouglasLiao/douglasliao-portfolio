import { createContext, useContext, type ReactNode } from 'react'
import type { Locale, Localized } from '@/types'
import { messages } from './messages'
import type { Messages } from './locales/pt-BR'

interface I18nValue {
  locale: Locale
  t: Messages
  /** Resolves a value written in both languages. */
  l: <T>(value: Localized<T>) => T
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: I18nValue = { locale, t: messages[locale], l: (v) => v[locale] }
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>')
  return value
}
