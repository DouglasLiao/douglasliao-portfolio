import type { EvidenceLevel } from '@/types'
import { useI18n } from '@/i18n'

const styles: Record<EvidenceLevel, string> = {
  verified: 'text-ok border-ok/40',
  implemented: 'text-info border-info/40',
  documented: 'text-warn border-warn/40',
  planned: 'text-plan border-plan/40 border-dashed'
}

const marks: Record<EvidenceLevel, string> = {
  verified: '●',
  implemented: '●',
  documented: '◐',
  planned: '○'
}

/** Shows how far a claim is backed by the repository. Colour is never the only signal. */
export function EvidenceBadge({ level }: { level: EvidenceLevel }) {
  const { t } = useI18n()
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 text-xs leading-5 font-medium ${styles[level]}`}
      data-level={level}
    >
      <span aria-hidden="true">{marks[level]}</span>
      {t.evidence[level]}
    </span>
  )
}
