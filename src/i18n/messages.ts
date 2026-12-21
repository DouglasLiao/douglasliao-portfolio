import { LOCALES, type Locale } from '@/types'
import ptBR from './locales/pt-BR.json'
import enJson from './locales/en.json'

/** The pt-BR file defines the shape; en.json must match it (checked here and in tests). */
export type Messages = typeof ptBR
const en: Messages = enJson

export const DEFAULT_LOCALE: Locale = 'pt'
export const LANG_STORAGE_KEY = 'lang'

export const messages: Record<Locale, Messages> = { pt: ptBR, en }

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt'
}

/** Picks the preferred locale: stored choice, then browser language, then default. */
export function detectLocale(stored: string | null, languages: readonly string[]): Locale {
  if (isLocale(stored)) return stored
  for (const lang of languages) {
    const base = lang.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return DEFAULT_LOCALE
}
