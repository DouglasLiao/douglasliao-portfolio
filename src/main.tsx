import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { AppRoutes } from '@/app/App'
import '@/styles/index.css'

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element in index.html')
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)

// Hydrate only when the static HTML was rendered for this exact URL. The dev server
// and 404.html (served for any unknown path) render from scratch instead.
const prerendered = container.dataset.prerendered
const current = window.location.pathname.replace(/\/+$/, '') || '/'
if (prerendered && prerendered === current) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
