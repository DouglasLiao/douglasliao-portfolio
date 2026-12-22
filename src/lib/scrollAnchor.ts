/**
 * Keeps the reader on the same section when the page is replaced by its translation.
 * The pixel offset alone is not enough: the two languages have different text lengths,
 * so the section under the header is recorded instead and restored after navigation.
 */
export interface ScrollAnchor {
  /** id of the section at the top of the viewport. */
  id: string
  /** Distance from the viewport top to that section, in pixels (usually ≤ 0). */
  offset: number
}

/**
 * The section being read: the last one whose top has reached its reading line. That line is
 * where a "#section" link would place it (scroll-padding-top plus the section's own
 * scroll-margin-top), and never above the sticky header. Null before the first section.
 */
export function captureScrollAnchor(): ScrollAnchor | null {
  // The site header is the first <header> in the document (case studies have their own later).
  const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  let anchor: ScrollAnchor | null = null
  for (const section of document.querySelectorAll<HTMLElement>('main section[id]')) {
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
    const line = Math.max(headerBottom, padding + margin) + 1
    const top = section.getBoundingClientRect().top
    if (top > line) break
    anchor = { id: section.id, offset: top }
  }
  return anchor
}

/** Router state is untyped: accept it only when it carries a well-formed anchor. */
export function readScrollAnchor(state: unknown): ScrollAnchor | null | undefined {
  if (typeof state !== 'object' || state === null || !('scrollAnchor' in state)) return undefined
  const value: unknown = state.scrollAnchor
  if (value === null) return null
  if (
    typeof value === 'object' &&
    'id' in value &&
    'offset' in value &&
    typeof value.id === 'string' &&
    typeof value.offset === 'number' &&
    Number.isFinite(value.offset)
  ) {
    return { id: value.id, offset: value.offset }
  }
  return undefined
}
