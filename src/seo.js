import { useEffect } from 'react'
import { metaFor, routePath } from './routes.js'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

// Keeps <title>, description and social tags in sync while navigating client-side.
// (The first load already has the right tags from the pre-rendered HTML.)
export default function useSeo(route) {
  useEffect(() => {
    const m = metaFor(route)
    const url = location.origin + routePath(route)
    const image = location.origin + (m.image || '/og.png')
    document.title = m.title
    setMeta('name', 'description', m.description)
    setMeta('property', 'og:title', m.title)
    setMeta('property', 'og:description', m.description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:title', m.title)
    setMeta('name', 'twitter:description', m.description)
    setMeta('name', 'twitter:image', image)

    let canon = document.head.querySelector('link[rel="canonical"]')
    if (!canon) {
      canon = document.createElement('link')
      canon.rel = 'canonical'
      document.head.appendChild(canon)
    }
    canon.href = url

    const robots = document.head.querySelector('meta[name="robots"]')
    if (m.noindex) setMeta('name', 'robots', 'noindex')
    else robots?.remove()
  }, [route.page, route.slug])
}
