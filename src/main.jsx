import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { normalizePath } from './seo.js'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
)

// Pages written by scripts/prerender.mjs carry the path they were rendered for.
// Hydrate only when it matches the current URL; otherwise render from scratch.
const prerenderedPath = container.dataset.prerenderedPath
if (prerenderedPath && prerenderedPath === normalizePath(window.location.pathname)) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
