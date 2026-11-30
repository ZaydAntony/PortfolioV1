import projects from './data.json'

// ---------- routing (clean URLs) ----------
export function parseRoute(path) {
  const parts = path.split('?')[0].split('#')[0].split('/').filter(Boolean)
  if (parts.length === 0) return { page: 'about' }
  if (parts.length === 1 && parts[0] === 'projects') return { page: 'projects' }
  if (parts.length === 1 && parts[0] === 'contact') return { page: 'contact' }
  if (parts.length === 2 && parts[0] === 'project' && projects.some((p) => p.slug === parts[1])) {
    return { page: 'project', slug: parts[1] }
  }
  return { page: 'notfound' }
}

export const routeKey = (r) => `${r.page}/${r.slug ?? ''}`

export function routePath(r) {
  if (r.page === 'projects') return '/projects'
  if (r.page === 'contact') return '/contact'
  if (r.page === 'project') return `/project/${r.slug}`
  return '/'
}

// every page that gets pre-rendered and listed in the sitemap
export function allRoutes() {
  return [
    { page: 'about' },
    { page: 'projects' },
    { page: 'contact' },
    ...projects.map((p) => ({ page: 'project', slug: p.slug })),
  ]
}

// ---------- page metadata ----------
export function metaFor(r) {
  switch (r.page) {
    case 'projects':
      return {
        title: 'Projects — Zayd',
        description: 'Payments, point of sale and AI tools by Zayd, a backend developer in Nairobi: SnapPay, Dev POS, Raggit and more.',
      }
    case 'contact':
      return {
        title: 'Contact — Zayd',
        description: 'Get in touch with Zayd, a freelance backend developer in Nairobi, about a project, a bug or a class.',
      }
    case 'project': {
      const p = projects.find((x) => x.slug === r.slug)
      return { title: `${p.title} — Zayd`, description: p.description, image: p.images?.[0] }
    }
    case 'notfound':
      return { title: 'Page not found — Zayd', description: 'This page could not be found.', noindex: true }
    default:
      return {
        title: 'Zayd — Backend developer & coding instructor in Nairobi',
        description: 'Freelance backend developer in Nairobi building APIs, payments and business tools with Python and Django. Open to freelance projects.',
      }
  }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// <head> tags written into each pre-rendered page (so crawlers and link previews see them)
export function headHtml(r, site) {
  const m = metaFor(r)
  const path = routePath(r)
  const url = site + path
  const image = site + (m.image || '/og.png')
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    m.noindex ? '<meta name="robots" content="noindex">' : '',
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Zayd">',
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${image}">`,
  ]
  if (r.page === 'about') {
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Zayd',
      jobTitle: 'Backend developer and coding instructor',
      url: site + '/',
      sameAs: ['https://github.com/ZaydAntony'],
      address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.filter(Boolean).join('\n')
}
