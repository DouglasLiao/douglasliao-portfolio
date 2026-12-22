import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { hashToId } from '@/lib/hash'
import { readScrollAnchor } from '@/lib/scrollAnchor'

/**
 * Decides the scroll position after each navigation:
 * - a language switch carries a scroll anchor: keep the same section under the header;
 * - a "#hash" link scrolls to its target and moves focus there for keyboard users;
 * - anything else starts at the top.
 * It runs per navigation (location.key), so clicking the same "#section" link again,
 * after scrolling away, scrolls back to it. On the first render (hydration) it only handles a
 * "#hash": forcing the top there would undo a scroll made before hydration or restored on reload.
 */
export function ScrollManager() {
  const location = useLocation()
  const { pathname, hash, key } = location
  // Router state is untyped; it is validated by readScrollAnchor.
  const state: unknown = location.state
  const firstRender = useRef(true)
  useEffect(() => {
    const initial = firstRender.current
    firstRender.current = false
    const anchor = readScrollAnchor(state)
    if (anchor !== undefined) {
      const el = anchor ? document.getElementById(anchor.id) : null
      // Instant: the reader should not see the page slide after switching language.
      window.scrollTo({
        top: el && anchor ? window.scrollY + el.getBoundingClientRect().top - anchor.offset : 0,
        behavior: 'instant'
      })
      return
    }
    if (hash) {
      const el = document.getElementById(hashToId(hash))
      if (el) {
        el.scrollIntoView()
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
        return
      }
    }
    if (!initial) window.scrollTo(0, 0)
  }, [pathname, hash, state, key])
  return null
}
