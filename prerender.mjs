// Runs after the two Vite builds. Renders every page to static HTML (with its own
// <title>, description and social tags) so search engines and link previews get real
// content, then writes sitemap.xml and robots.txt.
import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// Set SITE_URL in Render's environment settings to your real address.
const SITE = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || 'https://zayd-portfolio.onrender.com').replace(/\/+$/, '')

const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = await fs.readFile('dist/index.html', 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html template is missing the <!--head--> marker or the empty #root div')
}

const routes = ssr.allRoutes()
for (const route of routes) {
  const p = ssr.routePath(route)
  const html = template
    .replace('<!--head-->', () => ssr.headHtml(route, SITE))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${p}">${ssr.render(route)}</div>`)
  const file = p === '/' ? 'dist/index.html' : path.join('dist', p, 'index.html')
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, html)
}

const urls = routes.map((r) => `  <url><loc>${SITE}${ssr.routePath(r)}</loc></url>`).join('\n')
await fs.writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await fs.writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
await fs.rm('dist-ssr', { recursive: true, force: true })

console.log(`prerendered ${routes.length} pages for ${SITE}`)
