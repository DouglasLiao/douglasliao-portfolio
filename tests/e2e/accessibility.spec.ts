import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// WCAG 2.1 A/AA audit of the rendered pages, in both themes. Runs on desktop and mobile.
const pages = [
  '/pt',
  '/en/projects',
  '/en/projects/bemfarma',
  '/pt/projects/quitto',
  '/en/projects/sentinela',
  '/pt/projects/network-learn',
  '/en/nope'
]

for (const scheme of ['light', 'dark'] as const) {
  for (const url of pages) {
    test(`${url} has no WCAG A/AA violations (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
      await page.goto(url)
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      const summary = results.violations.map(
        (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`
      )
      expect(summary).toEqual([])
    })
  }
}
