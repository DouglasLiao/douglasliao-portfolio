import { afterEach, describe, expect, it } from 'vitest'
import { applyTheme, initialTheme, readTheme, THEME_STORAGE_KEY } from '@/lib/theme'

afterEach(() => {
  document.documentElement.className = ''
  localStorage.clear()
})

describe('theme', () => {
  it('uses the stored choice before the system preference', () => {
    expect(initialTheme('light', true)).toBe('light')
    expect(initialTheme('dark', false)).toBe('dark')
    expect(initialTheme(null, true)).toBe('dark')
    expect(initialTheme('bogus', false)).toBe('light')
  })

  it('applies and persists the theme', () => {
    applyTheme('dark')
    expect(readTheme()).toBe('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    applyTheme('light')
    expect(readTheme()).toBe('light')
  })
})
