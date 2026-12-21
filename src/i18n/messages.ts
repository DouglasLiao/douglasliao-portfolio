import { LOCALES, type Locale } from '@/types'
import ptBR from './locales/pt-BR.json'
import enJson from './locales/en.json'

/** The pt-BR file defines the shape; en.json must match it (checked here and in tests). */
export type Messages = typeof ptBR
const en: Messages = enJson

export const DEFAULT_LOCALE: Locale = 'en'
export const LANG_STORAGE_KEY = 'lang'

export const messages: Record<Locale, Messages> = { pt: ptBR, en }

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt'
}

/** Picks the locale for "/": the visitor's stored choice, otherwise English (the default). */
export function detectLocale(stored: string | null): Locale {
  return isLocale(stored) ? stored : DEFAULT_LOCALE
}
