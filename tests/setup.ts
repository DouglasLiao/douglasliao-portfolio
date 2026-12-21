import '@testing-library/jest-dom/vitest'

// jsdom does not implement scrolling; the ScrollManager calls these on navigation.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

// React Flow measures nodes; jsdom has neither ResizeObserver nor DOMMatrixReadOnly.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
window.ResizeObserver ??= ResizeObserverStub
window.DOMMatrixReadOnly ??= class {
  m22 = 1
  constructor(transform?: string) {
    const scale = /scale\(([\d.]+)/.exec(transform ?? '')?.[1]
    if (scale) this.m22 = Number(scale)
  }
} as unknown as typeof DOMMatrixReadOnly
if (!('matchMedia' in window)) {
  Object.defineProperty(window, 'matchMedia', {
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false
    })
  })
}
