import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** False while prerendering and during hydration, true afterwards. Safe for SSR. */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false
  )
}

/** Whether the primary pointer is coarse (touch). False on the server. */
export function useCoarsePointer(): boolean {
  return useSyncExternalStore(
    noop,
    () => window.matchMedia('(pointer: coarse)').matches,
    () => false
  )
}
