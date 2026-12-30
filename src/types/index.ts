/** English first: it is the default language and leads the language selector. */
export const LOCALES = ['en', 'pt'] as const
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

/** What a box in the system map is. Drives its icon. */
export type SystemNodeKind =
  'actor' | 'gateway' | 'frontend' | 'service' | 'worker' | 'datastore' | 'broker' | 'external'

export interface SystemNode {
  id: string
  label: string | Localized
  kind: SystemNodeKind
  detail: Localized
  /** Omitted for actors (people, browsers) that are not part of the code. */
  level?: EvidenceLevel
  /** Top-left corner on the canvas, in pixels. Laid out by hand for a readable map. */
  position: { x: number; y: number }
}

export interface SystemEdge {
  id: string
  source: string
  target: string
  label: Localized
  /** sync: request/response; async: message, queue or event. */
  mode: 'sync' | 'async'
  level: EvidenceLevel
}

/** How the parts of a system talk to each other, rendered with React Flow. */
export interface SystemMap {
  caption: Localized
  nodes: SystemNode[]
  edges: SystemEdge[]
}

/** An extra React Flow map shown under the system map, e.g. the repository layers or a flowchart. */
export interface FlowMap {
  title: Localized
  map: SystemMap
}

export interface StackGroup {
  label: Localized
  items: string[]
}

export type ProjectSlug = 'bemfarma' | 'quitto' | 'sentinela' | 'network-learn'

export interface Project {
  slug: ProjectSlug
  name: string
  repository: { owner: string; name: string; branch: string }
  category: Localized
  tagline: Localized
  /** Set while the project is unfinished: what exists today, shown next to an "in progress" tag. */
  progress?: Localized
  cardTechnologies: string[]
  overview: Localized
  problem: Localized
  objectives: Localized<string[]>
  architecture: { summary: Localized; system: SystemMap; flows?: FlowMap[]; diagrams: Diagram[] }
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
  /** One line on what the product is, shown under the role. */
  summary?: Localized
  responsibilities: Localized<string[]>
  technologies: string[]
}

export interface EducationEntry {
  institution: string
  degree: Localized
  /** YYYY-MM; omitted when only the completion date is known. */
  start?: string
  end: string | null
}

export interface SkillGroup {
  id: string
  label: Localized
  items: string[]
}
