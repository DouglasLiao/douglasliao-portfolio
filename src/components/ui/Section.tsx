import type { ReactNode } from 'react'

interface Props {
  id: string
  title: string
  intro?: string
  children: ReactNode
}

/** A homepage section with a labelled heading. */
export function Section({ id, title, intro, children }: Props) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className="border-t border-line py-16 sm:py-20">
      <div className="container-page">
        <SectionTitle id={headingId}>{title}</SectionTitle>
        {intro && <p className="prose-text mt-3 text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export function SectionTitle({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-serif text-[clamp(1.6rem,1.3rem+1.2vw,2.15rem)] leading-tight font-semibold tracking-tight"
    >
      {children}
    </h2>
  )
}
