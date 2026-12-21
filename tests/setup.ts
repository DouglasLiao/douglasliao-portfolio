import '@testing-library/jest-dom/vitest'

// jsdom does not implement scrolling; the ScrollManager calls these on navigation.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}
