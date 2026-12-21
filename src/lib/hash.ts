/** Decodes a "#hash" into an element id. A malformed escape (e.g. "#%") falls back to the raw text. */
export function hashToId(hash: string): string {
  const raw = hash.replace(/^#/, '')
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}
