import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { hashToId } from '@/lib/hash'

/**
 * Scrolls to the target of "#hash" links and to the top on page changes,
 * and moves focus to the target so keyboard users land in the right place.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hashToId(hash))
      if (el) {
        el.scrollIntoView()
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        el.focus({ preventScroll: true })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
