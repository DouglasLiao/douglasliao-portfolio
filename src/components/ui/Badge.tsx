import type { ReactNode } from 'react'

/** Neutral technology label. */
export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-line bg-surface px-2 py-0.5 font-mono text-[0.8rem] leading-6 text-fg">
      {children}
    </span>
  )
}
