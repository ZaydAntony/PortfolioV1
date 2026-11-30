import { useEffect, useRef, useState } from 'react'
import Sprite from './components/Sprite.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import Contact from './pages/Contact.jsx'
import Project from './pages/Project.jsx'
import NotFound from './pages/NotFound.jsx'
import useReveal from './useReveal.js'
import useSeo from './seo.js'
import { parseRoute, routeKey } from './routes.js'

const PAGES = { about: About, projects: Projects, contact: Contact, project: Project, notfound: NotFound }

// `route` is passed in when pre-rendering on the server; in the browser it comes from the URL.
export default function App({ route: initial }) {
  const [route, setRoute] = useState(() => initial ?? parseRoute(location.pathname))

  useEffect(() => {
    const onPop = () => setRoute(parseRoute(location.pathname))

    // Internal links are plain <a href="/projects"> (crawlable); this makes them instant.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a')
      const href = a?.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//')) return
      if (a.target === '_blank' || a.hasAttribute('download')) return
      e.preventDefault()
      if (href !== location.pathname) history.pushState(null, '', href)
      setRoute(parseRoute(href))
    }

    addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const key = routeKey(route)
  const mounted = useRef(false)
  useEffect(() => {
    if (mounted.current) window.scrollTo({ top: 0, behavior: 'instant' })
    mounted.current = true
  }, [key])
  useReveal(key)
  useSeo(route)

  const Page = PAGES[route.page]
  return (
    <>
      <Sprite />
      <Nav route={route.page} />
      <main>
        <Page key={key} slug={route.slug} />
      </main>
      <Footer />
    </>
  )
}
