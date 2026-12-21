import { describe, expect, it } from 'vitest'
import { detectLocale, isLocale, messages, otherLocale } from '@/i18n'

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
  return typeof value
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings)
  return []
}

describe('translations', () => {
  it('have the same keys and list lengths in both languages', () => {
    expect(shape(messages.en)).toEqual(shape(messages.pt))
  })

  it('contain no empty strings', () => {
    for (const locale of ['pt', 'en'] as const) {
      expect(strings(messages[locale]).filter((s) => !s.trim())).toEqual([])
    }
  })

  it('declare correct html languages', () => {
    expect(messages.pt.meta.htmlLang).toBe('pt-BR')
    expect(messages.en.meta.htmlLang).toBe('en')
  })
})

describe('locale detection', () => {
  it('prefers a stored choice', () => {
    expect(detectLocale('en', ['pt-BR'])).toBe('en')
  })
  it('falls back to the browser language', () => {
    expect(detectLocale(null, ['en-US', 'pt-BR'])).toBe('en')
    expect(detectLocale(null, ['pt-PT'])).toBe('pt')
  })
  it('ignores invalid stored values and unsupported languages', () => {
    expect(detectLocale('fr', ['de-DE'])).toBe('pt')
  })
  it('validates and swaps locales', () => {
    expect(isLocale('pt')).toBe(true)
    expect(isLocale('pt-BR')).toBe(false)
    expect(otherLocale('pt')).toBe('en')
  })
})
