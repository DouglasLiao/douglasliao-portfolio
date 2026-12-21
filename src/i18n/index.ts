// Public entry point of the i18n layer.
export { LOCALES, type Locale } from '@/types'
export type { Messages } from './locales/pt-BR'
export {
  DEFAULT_LOCALE,
  LANG_STORAGE_KEY,
  messages,
  isLocale,
  otherLocale,
  detectLocale
} from './messages'
export { I18nProvider, useI18n } from './I18nProvider'
