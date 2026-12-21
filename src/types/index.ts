export const LOCALES = ['pt', 'en'] as const
export type Locale = (typeof LOCALES)[number]

/** A value written once per supported language. */
export type Localized<T = string> = Record<Locale, T>

/**
 * How confident the portfolio is about a claim (see docs/CONTENT_POLICY.md).
 * - verified: implemented and executed by the author for this portfolio.
 * - implemented: code and tests exist in the repository; not re-run for this site.
 * - documented: an accepted architecture decision, not (fully) built yet.
 * - planned: on the repository roadmap.
 */
export type EvidenceLevel = 'verified' | 'implemented' | 'documented' | 'planned'

export interface SourceRef {
  /** Path inside the repository, e.g. docs/adr/0005-inventory-fefo-concurrency.md */
  path: string
}

export interface StatusItem {
  label: Localized
  level: EvidenceLevel
  source?: SourceRef
}

export interface Decision {
  title: Localized
  context: Localized
  decision: Localized
  tradeoff: Localized
  source?: SourceRef
}

export interface DiagramStep {
  /** A plain string for code names (FastAPI, inventory.reserve()); localised otherwise. */
  label: string | Localized
  detail: Localized
  level?: EvidenceLevel
}

export interface Diagram {
  title: Localized
  caption: Localized
  steps: DiagramStep[]
}

export interface StackGroup {
  label: Localized
  items: string[]
}

export type ProjectSlug = 'bemfarma' | 'quitto' | 'sentinela'

export interface Project {
  slug: ProjectSlug
  name: string
  repository: { owner: string; name: string; branch: string }
  category: Localized
  tagline: Localized
  cardTechnologies: string[]
  overview: Localized
  problem: Localized
  objectives: Localized<string[]>
  architecture: { summary: Localized; diagrams: Diagram[] }
  stack: StackGroup[]
  features: StatusItem[]
  decisions: Decision[]
  challenges: Localized<string[]>
  testing: { summary: Localized; items: StatusItem[] }
  status: { summary: Localized; items: StatusItem[] }
  future: Localized<string[]>
}

export interface ExperienceEntry {
  organization: string
  role: Localized
  start: string // YYYY-MM
  end: string | null // null = current
  location?: Localized
  responsibilities: Localized<string[]>
  technologies: string[]
}

export interface EducationEntry {
  institution: string
  degree: Localized
  start: string
  end: string | null
}

export interface SkillGroup {
  id: string
  label: Localized
  items: string[]
}
