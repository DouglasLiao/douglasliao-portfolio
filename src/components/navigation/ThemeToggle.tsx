import { Moon, Sun } from 'lucide-react'
import { useI18n } from '@/i18n'
import { useTheme } from '@/lib/theme'

export function ThemeToggle() {
  const { t } = useI18n()
  const [theme, toggle] = useTheme()
  const label = theme === 'dark' ? t.a11y.toLight : t.a11y.toDark
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      data-testid="theme-toggle"
      className="inline-flex size-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
    >
      {theme === 'dark' ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  )
}
