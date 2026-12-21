import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X } from 'lucide-react'
import { useI18n } from '@/i18n'
import { paths } from '@/lib/routes'
import { profile } from '@/data/profile/profile'
import { navItems } from './navItems'
import { ThemeToggle } from './ThemeToggle'
import { LanguageSelector } from './LanguageSelector'

export function Header() {
  const { locale, t } = useI18n()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const items = navItems(t)

  // Close the mobile menu after navigating.
  const [lastKey, setLastKey] = useState(location.key)
  if (location.key !== lastKey) {
    setLastKey(location.key)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const linkClass = 'rounded px-1 py-1 text-muted transition-colors hover:text-fg'

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to={paths.home(locale)} className="font-serif text-lg font-semibold tracking-tight">
          {profile.name}
        </Link>

        <nav aria-label={t.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-5 text-[0.95rem]">
            {items.map((item) => (
              <li key={item.id}>
                <Link to={paths.section(locale, item.id)} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageSelector />
          <ThemeToggle />
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
            data-testid="menu-button"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label={t.a11y.mainNav}
        hidden={!open}
        className="border-t border-line bg-bg md:hidden"
        data-testid="mobile-menu"
      >
        <ul className="container-page flex flex-col py-2">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                to={paths.section(locale, item.id)}
                className="block py-3 text-base text-fg"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
