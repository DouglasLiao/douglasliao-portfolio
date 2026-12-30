import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderAt } from './render'
import { profile } from '@/data/profile/profile'

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.className = ''
})

describe('home page', () => {
  it('renders the hero, the three projects and the portrait in Portuguese', () => {
    renderAt('/pt')
    expect(screen.getByRole('heading', { level: 1, name: 'Douglas Liao' })).toBeInTheDocument()
    expect(screen.getByAltText('Retrato de Douglas Liao')).toBeInTheDocument()
    for (const name of ['BemFarma', 'Quitto', 'Sentinela']) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
    }
  })

  it('renders in English under /en', () => {
    renderAt('/en')
    expect(screen.getByText(/Software Engineer · Backend and Full Stack/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument()
  })

  it('shows the confirmed experience before the projects', () => {
    renderAt('/en')
    const experience = screen.getByRole('heading', { level: 2, name: 'Professional experience' })
    const projects = screen.getByRole('heading', { level: 2, name: 'Projects' })
    expect(
      experience.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(screen.getByText(/Full Stack Software Engineer · ZPE Systems/)).toBeInTheDocument()
    expect(screen.getByText(/Aug 2023/)).toBeInTheDocument()
  })

  it('offers the CV in the current language', () => {
    renderAt('/pt')
    expect(screen.getByTestId('hero-resume')).toHaveAttribute('href', '/cv/douglas-liao-cv-pt.pdf')
    expect(screen.getByTestId('contact-resume')).toHaveAttribute('download')
  })

  it('links contact and project cards to the right places', () => {
    renderAt('/en')
    expect(screen.getByTestId('contact-github')).toHaveAttribute('href', profile.githubUrl)
    expect(screen.getByTestId('contact-github')).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.getByTestId('contact-github')).toHaveTextContent('GitHub: github.com/DouglasLiao')
    expect(screen.getByTestId('contact-email')).toHaveAttribute(
      'href',
      `mailto:${profile.email ?? ''}`
    )
    expect(screen.getByTestId('contact-linkedin')).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/douglas-liao/'
    )
    const card = screen.getByTestId('project-card-quitto')
    expect(within(card).getByRole('link', { name: /Case study/ })).toHaveAttribute(
      'href',
      '/en/projects/quitto'
    )
    expect(within(card).getByRole('link', { name: /Repository/ })).toHaveAttribute(
      'href',
      'https://github.com/DouglasLiao/quitto'
    )
  })
})

describe('language switching', () => {
  it('keeps the current page and remembers the choice', async () => {
    renderAt('/pt/projects/bemfarma')
    expect(screen.getByRole('heading', { name: 'Visão geral' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: /English/ }))
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument()
    expect(localStorage.getItem('lang')).toBe('en')
  })
})

describe('theme toggle', () => {
  it('switches and persists the theme', async () => {
    renderAt('/en')
    await userEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })
})

describe('mobile menu', () => {
  it('opens, exposes its state and closes with Escape', async () => {
    renderAt('/en')
    const button = screen.getByTestId('menu-button')
    const menu = screen.getByTestId('mobile-menu')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(menu).not.toBeVisible()
    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(menu).toBeVisible()
    await userEvent.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('case studies', () => {
  it.each(['bemfarma', 'quitto', 'sentinela', 'network-learn'])(
    '%s renders all twelve sections',
    (slug) => {
      renderAt(`/en/projects/${slug}`)
      const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
      expect(headings).toEqual(
        expect.arrayContaining([
          'Overview',
          'Problem',
          'Objectives',
          'Architecture',
          'Technology stack',
          'Main functionality',
          'Engineering decisions',
          'Challenges',
          'Testing strategy',
          'Current implementation status',
          'Next steps',
          'Repository'
        ])
      )
    }
  )

  it('shows Sentinela planned work as planned', () => {
    renderAt('/en/projects/sentinela')
    const status = screen.getByRole('region', { name: 'Current implementation status' })
    expect(within(status).getAllByText('Planned')).toHaveLength(3)
  })
})

describe('not found', () => {
  it.each(['/en/projects/nope', '/fr', '/en/nope', '/nope'])('%s renders the 404 page', (url) => {
    renderAt(url)
    expect(screen.getByTestId('not-found')).toBeInTheDocument()
  })
})
