// Runs after `vite build`. For every page in src/content/routes.js it writes
// dist/<page>/index.html with that page's own <title>, description, canonical
// link, Open Graph tags and robots tag, so link previews and search engines see
// the right words even before JavaScript runs. Also writes 404.html,
// robots.txt and sitemap.xml.
//
// While site.launch.indexable is false (the proposal), every page says
// "noindex" and robots.txt blocks all crawlers.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { notFound, routes } from '../src/content/routes.js'
import { site } from '../src/content/site.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const siteUrl = (process.env.SITE_URL || site.launch.siteUrl).replace(/\/$/, '')
const indexable = site.launch.indexable && process.env.FORCE_NOINDEX !== '1'

const template = readFileSync(join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function render({ title, description, path, noindex }) {
  const url = `${siteUrl}${path}`
  const robots = noindex ? 'noindex, nofollow' : 'index, follow'
  let html = template
  const swaps = [
    [/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`],
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(description)}" />`],
    [/<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${robots}" />`],
    [/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)}" />`],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(description)}" />`],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`],
    [/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${siteUrl}/og-image.png" />`],
  ]
  for (const [re, value] of swaps) {
    if (!re.test(html)) throw new Error(`prerender: could not find ${re} in dist/index.html`)
    html = html.replace(re, value)
  }
  return html
}

let count = 0
for (const r of routes) {
  const html = render({ ...r, noindex: !indexable || r.alwaysNoindex })
  const file = r.path === '/' ? join(dist, 'index.html') : join(dist, r.path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  count++
}

writeFileSync(join(dist, '404.html'), render({ ...notFound, path: '/404', noindex: true }))

writeFileSync(
  join(dist, 'robots.txt'),
  indexable
    ? `User-agent: *\nAllow: /\nDisallow: /media-kit\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : '# The Janella Diaries is a proposal: not open to search engines yet.\nUser-agent: *\nDisallow: /\n',
)

const today = new Date().toISOString().slice(0, 10)
const urls = routes
  .filter((r) => !r.hidden)
  .map((r) => `  <url><loc>${siteUrl}${r.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

console.log(`prerender: ${count} pages + 404.html, robots.txt, sitemap.xml (indexable: ${indexable}, site: ${siteUrl})`)
