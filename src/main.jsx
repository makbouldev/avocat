import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { getPage } from './pages'
import './fonts.css'
import './styles.css'

const root = document.getElementById('root')
const page = getPage(window.location.pathname)
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)

if (root.dataset.page === page.id && root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  document.title = page.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  createRoot(root).render(app)
}
