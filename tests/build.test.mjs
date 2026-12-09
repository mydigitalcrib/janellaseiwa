// The built site (dist/): one page per route, all kept out of search engines
// while the site is a proposal. Run `npm run build` first; skipped without dist.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { routes } from '../src/content/routes.js'
import { site } from '../src/content/site.js'

const dist = 'dist'
const skip = !existsSync(join(dist, 'index.html')) && 'run npm run build first'
const pageFile = (path) => join(dist, path === '/' ? '' : path.slice(1), 'index.html')

test('every route has its own page with its own title', { skip }, () => {
  for (const r of routes) {
    const html = readFileSync(pageFile(r.path), 'utf8')
    assert.ok(html.includes(`<title>${r.title.replace(/&/g, '&amp;')}</title>`) || html.includes(r.title), r.path)
  }
  assert.ok(existsSync(join(dist, '404.html')))
})

test('nothing is indexable while the site is a proposal', { skip }, () => {
  if (site.launch.indexable) return
  for (const r of routes) assert.match(readFileSync(pageFile(r.path), 'utf8'), /name="robots" content="noindex/, r.path)
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Disallow: \//)
})

test('the build makes no requests to font or analytics services', { skip }, () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8')
  assert.doesNotMatch(html, /googleapis|gstatic|googletagmanager|google-analytics|facebook\.net|hotjar/)
})
