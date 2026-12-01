import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './fixes.css'
import './projects.css'
import './mobile.css'
import App from './App.jsx'

const root = document.getElementById('root')
const path = location.pathname.replace(/\/+$/, '') || '/'

// Pre-rendered HTML for this exact path -> hydrate it. Otherwise (dev server, or a
// path the host rewrote to index.html) render from scratch.
if (root.dataset.path === path) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
