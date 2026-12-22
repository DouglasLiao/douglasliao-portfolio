import { describe, expect, it } from 'vitest'
import { readScrollAnchor } from '@/lib/scrollAnchor'

describe('scroll anchor in router state', () => {
  it('accepts a well-formed anchor and an explicit "top of page"', () => {
    expect(readScrollAnchor({ scrollAnchor: { id: 'skills', offset: -40 } })).toEqual({
      id: 'skills',
      offset: -40
    })
    expect(readScrollAnchor({ scrollAnchor: null })).toBeNull()
  })

  it('ignores missing or malformed state', () => {
    expect(readScrollAnchor(null)).toBeUndefined()
    expect(readScrollAnchor({})).toBeUndefined()
    expect(readScrollAnchor({ scrollAnchor: { id: 1, offset: 0 } })).toBeUndefined()
    expect(readScrollAnchor({ scrollAnchor: { id: 'a', offset: Number.NaN } })).toBeUndefined()
  })
})
