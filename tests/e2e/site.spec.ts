import { expect, test, type Page } from '@playwright/test'

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 768

async function noHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  )
  expect(overflow).toBeLessThanOrEqual(0)
}

test('root opens in English by default', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'pt-BR' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await context.close()
})

test('root honours a stored language', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('lang', 'pt'))
  await page.goto('/')
  await expect(page).toHaveURL(/\/pt$/)
})

test('language selector lists English first', async ({ page }) => {
  await page.goto('/pt')
  const selector = page.getByRole('navigation', { name: 'Idioma' })
  await expect(selector.getByRole('link')).toHaveText([/^EN/, /^PT/])
})

test('the CV download serves both PDFs', async ({ page, request }) => {
  await page.goto('/en')
  await expect(page.getByTestId('contact-resume')).toHaveAttribute(
    'href',
    '/cv/douglas-liao-cv-en.pdf'
  )
  for (const lang of ['en', 'pt']) {
    const response = await request.get(`/cv/douglas-liao-cv-${lang}.pdf`)
    expect(response.status()).toBe(200)
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
  }
})

test('unfinished projects are marked as in progress', async ({ page }) => {
  await page.goto('/en/projects')
  await expect(page.getByTestId('progress-sentinela')).toContainText('In progress')
  await expect(page.getByTestId('progress-bemfarma')).toHaveCount(0)
  await page.goto('/pt/projects/sentinela')
  await expect(page.getByTestId('progress-sentinela')).toContainText('Em andamento')
})

test('contact lists the LinkedIn profile', async ({ page }) => {
  await page.goto('/en')
  const link = page.getByTestId('contact-linkedin')
  await expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/douglas-liao/')
  await expect(link).toContainText('linkedin.com/in/douglas-liao')
})

test('home page has prerendered metadata and content', async ({ page }) => {
  await page.goto('/pt')
  await expect(page).toHaveTitle('Douglas Liao · Engenheiro de Software')
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/pt$/)
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Douglas Liao/)
  await expect(page.getByRole('heading', { level: 1, name: 'Douglas Liao' })).toBeVisible()
  await expect(page.getByAltText('Retrato de Douglas Liao')).toBeVisible()
  await noHorizontalOverflow(page)
})

test('navigation reaches sections and case studies', async ({ page }) => {
  await page.goto('/en')
  if (isMobile(page)) {
    await page.getByTestId('menu-button').click()
    await expect(page.getByTestId('mobile-menu')).toBeVisible()
    await page.getByTestId('mobile-menu').getByRole('link', { name: 'Projects' }).click()
    await expect(page.getByTestId('mobile-menu')).toBeHidden()
  } else {
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Projects' })
      .click()
  }
  await expect(page).toHaveURL(/\/en#projects$/)
  await expect(page.locator('#projects')).toBeInViewport()

  await page
    .getByTestId('project-card-sentinela')
    .getByRole('link', { name: /Case study/ })
    .click()
  await expect(page).toHaveURL(/\/en\/projects\/sentinela$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Sentinela' })).toBeVisible()
  await expect(page).toHaveTitle(/Sentinela/)
})

for (const slug of ['bemfarma', 'quitto', 'sentinela', 'network-learn']) {
  test(`case study ${slug} loads directly in both languages`, async ({ page }) => {
    for (const [lang, heading] of [
      ['pt', 'Estado atual da implementação'],
      ['en', 'Current implementation status']
    ] as const) {
      const response = await page.goto(`/${lang}/projects/${slug}`)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible()
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1)
      await noHorizontalOverflow(page)
    }
  })
}

test('language switch keeps the page and persists', async ({ page }) => {
  await page.goto('/pt/projects/quitto')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en\/projects\/quitto$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 2, name: 'Overview' })).toBeVisible()
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
})

/**
 * id of the section being read, or 'top' before the first section. Same rule as
 * captureScrollAnchor: a section counts once its top reaches where a "#section" link puts it.
 */
async function sectionAtTop(page: Page): Promise<string> {
  return page.evaluate(() => {
    const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    let current = 'top'
    for (const section of document.querySelectorAll('main section[id]')) {
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
      const line = Math.max(headerBottom, padding + margin) + 1
      if (section.getBoundingClientRect().top > line) break
      current = section.id
    }
    return current
  })
}

/**
 * Clicks a language link where it is, like a reader would. locator.click() first scrolls the
 * page to reveal the target, even inside the sticky header, which would move the reader.
 */
async function switchLanguage(page: Page, name: 'English' | 'Português') {
  const box = await page.getByRole('link', { name }).boundingBox()
  if (!box) throw new Error(`language link "${name}" is not visible`)
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
}

async function scrollToSection(page: Page, id: string) {
  await page.evaluate((target) => {
    const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
    const el = document.getElementById(target)
    if (el) {
      const top = window.scrollY + el.getBoundingClientRect().top - header + 40
      window.scrollTo({ top, behavior: 'instant' })
    }
  }, id)
}

test.describe('scroll position when switching language', () => {
  test('keeps the section being read', async ({ page }) => {
    await page.goto('/en')
    await scrollToSection(page, 'skills')
    await expect.poll(() => sectionAtTop(page)).toBe('skills')
    await switchLanguage(page, 'Português')
    await expect(page).toHaveURL(/\/pt$/)
    await expect.poll(() => sectionAtTop(page)).toBe('skills')
  })

  test('ignores a stale #section after scrolling back to the top', async ({ page }) => {
    await page.goto('/en')
    await page.getByRole('link', { name: 'See projects' }).click()
    await expect(page).toHaveURL(/\/en#projects$/)
    await expect.poll(() => sectionAtTop(page)).toBe('projects')
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await switchLanguage(page, 'Português')
    await expect(page).toHaveURL(/\/pt$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Douglas Liao' })).toBeInViewport()
    expect(await page.evaluate(() => window.scrollY)).toBe(0)
  })

  test('keeps the section on a case study', async ({ page }) => {
    await page.goto('/en/projects/quitto')
    await scrollToSection(page, 'decisions')
    await expect.poll(() => sectionAtTop(page)).toBe('decisions')
    await switchLanguage(page, 'Português')
    await expect(page).toHaveURL(/\/pt\/projects\/quitto$/)
    await expect.poll(() => sectionAtTop(page)).toBe('decisions')
  })
})

test('a #section link scrolls again after the reader scrolled away', async ({ page }) => {
  await page.goto('/en')
  const seeProjects = page.getByRole('link', { name: 'See projects' })
  await seeProjects.click()
  await expect.poll(() => sectionAtTop(page)).toBe('projects')
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await seeProjects.click()
  await expect.poll(() => sectionAtTop(page)).toBe('projects')
})

test('theme toggle switches and persists across reloads', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/en')
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await page.getByTestId('theme-toggle').click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible()
})

test('a malformed hash does not blank the page', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/en#%')
  await expect(page.getByRole('heading', { level: 1, name: 'Douglas Liao' })).toBeVisible()
  await page.waitForLoadState('networkidle')
  await expect(page.getByRole('heading', { level: 1, name: 'Douglas Liao' })).toBeVisible()
  expect(errors).toEqual([])
})

test('unknown routes return 404 with the not-found page', async ({ page }) => {
  for (const url of ['/en/projects/unknown', '/nothing-here']) {
    const response = await page.goto(url)
    expect(response?.status()).toBe(404)
    await expect(page.getByTestId('not-found')).toBeVisible()
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
})

test('external links open safely', async ({ page }) => {
  await page.goto('/en')
  const github = page.getByTestId('contact-github')
  await expect(github).toHaveAttribute('href', 'https://github.com/DouglasLiao')
  await expect(github).toHaveAttribute('target', '_blank')
  await expect(github).toHaveAttribute('rel', 'noopener noreferrer')
})

test('keyboard users can skip to content', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium')
  await page.goto('/en')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeVisible()
})

test('sitemap and robots are published', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const xml = await sitemap.text()
  expect(xml.match(/<loc>/g)).toHaveLength(12)
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Sitemap:')
})

test('the hydrated page logs no errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/en/projects/bemfarma')
  await page.getByRole('link', { name: 'Português' }).click()
  await expect(page).toHaveURL(/\/pt\/projects\/bemfarma$/)
  expect(errors).toEqual([])
})

for (const [slug, nodes, edges] of [
  ['bemfarma', 9, 9],
  ['quitto', 10, 9],
  ['sentinela', 9, 9],
  ['network-learn', 9, 9]
] as const) {
  test(`${slug} system map renders as an interactive diagram and as text`, async ({ page }) => {
    await page.goto(`/en/projects/${slug}`)
    const map = page.getByTestId('system-map')
    await expect(map.locator('.react-flow__node')).toHaveCount(nodes)
    await expect(map.locator('.react-flow__edge')).toHaveCount(edges)
    await expect(map.getByRole('button', { name: 'Zoom in' })).toBeVisible()
    // The text alternative is prerendered, so it exists before and without JavaScript.
    await expect(map.getByTestId('system-map-text').locator('li')).toHaveCount(edges)
    await map.getByText('View connections as text').click()
    await expect(map.getByTestId('system-map-text')).toBeVisible()
  })
}

test('network-learn shows the repository map and the journey flowchart', async ({ page }) => {
  await page.goto('/en/projects/network-learn')
  for (const [id, nodes, edges] of [
    ['flow-map-0', 8, 11],
    ['flow-map-1', 8, 7]
  ] as const) {
    const map = page.getByTestId(id)
    await map.scrollIntoViewIfNeeded()
    await expect(map.locator('.react-flow__node')).toHaveCount(nodes)
    await expect(map.locator('.react-flow__edge')).toHaveCount(edges)
    await expect(map.getByTestId('system-map-text').locator('li')).toHaveCount(edges)
  }
  await expect(page.getByRole('heading', { level: 3, name: 'Repository map' })).toBeVisible()
})

test('system map follows the language and stays inside the page', async ({ page }) => {
  await page.goto('/pt/projects/quitto')
  const map = page.getByTestId('system-map')
  await expect(map.locator('.react-flow__node', { hasText: 'Navegador' })).toBeVisible()
  await expect(map.getByRole('button', { name: 'Ampliar' })).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  )
  expect(overflow).toBeLessThanOrEqual(0)
})

test('React Flow is not downloaded on the home page', async ({ page }) => {
  const scripts: string[] = []
  page.on('request', (r) => r.resourceType() === 'script' && scripts.push(r.url()))
  await page.goto('/en')
  await page.waitForLoadState('networkidle')
  expect(scripts.some((url) => url.includes('SystemFlowCanvas'))).toBe(false)
})
