import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useI18n } from '@/i18n'

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> {
  href: string
  children: ReactNode
}

/** A link that opens in a new tab and says so to screen-reader users. */
export function ExternalLink({ children, ...props }: Props) {
  const { t } = useI18n()
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {t.a11y.externalLink}</span>
    </a>
  )
}
