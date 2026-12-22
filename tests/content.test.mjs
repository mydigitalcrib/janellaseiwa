// Content integrity: every post, chapter and page points at real things.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { videos } from '../src/content/videos.js'
import { chapters } from '../src/content/chapters.js'
import { routes, findRoute } from '../src/content/routes.js'
import { timeline } from '../src/content/about.js'
import { studios } from '../src/content/studios.js'
import { selectedWork } from '../src/content/work.js'
import { instagramStats, statText } from '../src/content/audience.js'
import { existsSync, readFileSync } from 'node:fs'
import { photoByName } from '../src/content/photos.js'

const chapterIds = new Set(chapters.map((c) => c.id))

test('video ids are unique', () => {
  const ids = videos.map((v) => v.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every video links to its own platform over https', () => {
  for (const v of videos) {
    const url = new URL(v.url)
    assert.equal(url.protocol, 'https:', v.id)
    const host = v.platform === 'tiktok' ? 'tiktok.com' : 'instagram.com'
    assert.ok(url.hostname.endsWith(host), `${v.id}: ${url.hostname}`)
    assert.ok(v.embedId && v.url.includes(v.embedId), `${v.id}: embedId must be part of the url`)
  }
})

test('every video has a real date, valid chapters and safe flags', () => {
  for (const v of videos) {
    assert.match(v.date, /^\d{4}-\d{2}-\d{2}$/, v.id)
    assert.ok(v.chapters.length > 0, v.id)
    for (const c of v.chapters) assert.ok(chapterIds.has(c), `${v.id}: unknown chapter ${c}`)
    assert.ok(['none', 'check'].includes(v.childPrivacy), v.id)
    assert.equal(v.approval, 'pending', `${v.id}: nothing is approved by Janella yet`)
    assert.ok(Array.isArray(v.brandTags), v.id)
  }
})

test('sponsored posts name their brands and carry the brand tag', () => {
  const sponsored = videos.filter((v) => v.sponsor)
  assert.ok(sponsored.length > 0)
  for (const v of sponsored) {
    assert.ok(v.sponsor.length > 0 && v.sponsor.every((b) => typeof b === 'string' && b.trim()), v.id)
    assert.ok(v.brandTags.length > 0, `${v.id}: a sponsored post tags the brand`)
    assert.ok(v.product, `${v.id}: say what the product is`)
    if (v.file) assert.equal(v.childPrivacy, 'none', `${v.id}: hosted sponsored videos never show her baby`)
  }
})

test('chapters: four, unique, and their evidence exists', () => {
  assert.equal(chapters.length, 4)
  assert.equal(chapterIds.size, 4)
  const videoIds = new Set(videos.map((v) => v.id))
  for (const c of chapters) {
    for (const id of c.evidence) assert.ok(videoIds.has(id), `${c.id}: missing evidence ${id}`)
    if (c.quote.videoId) assert.ok(videoIds.has(c.quote.videoId), `${c.id}: missing quote source`)
  }
})

test('routes are unique and every page has a title and description', () => {
  const paths = routes.map((r) => r.path)
  assert.equal(new Set(paths).size, paths.length)
  for (const r of routes) {
    assert.ok(r.title && r.description, r.path)
    assert.equal(findRoute(r.path)?.key, r.key, r.path)
  }
  assert.equal(findRoute('/no-such-page'), null)
})

test('the menu order starts at Home (the flip book follows it)', () => {
  const book = routes.filter((r) => !r.hidden)
  assert.equal(book[0].path, '/')
  assert.ok(book.length >= 5)
})

test('timeline facts and studio facts carry a source', () => {
  for (const t of timeline) assert.match(t.source, /^https:\/\//, t.title)
  for (const s of studios) assert.match(s.source || s.url || s.instagram || '', /^https:\/\//, s.id)
})

test('selected work and studio projects point at real posts, and every hosted file is there', () => {
  const ids = new Set(videos.map((v) => v.id))
  for (const w of selectedWork) assert.ok(ids.has(w.videoId), w.title)
  for (const s of studios) for (const p of s.projects) assert.ok(p.url || ids.has(p.videoId), p.title)
  for (const v of videos) for (const f of [v.file, v.poster, v.photo].filter(Boolean)) assert.ok(existsSync(`public/${f}`), f)
})

test('Instagram figures are dated, sourced and rounded the same way everywhere', () => {
  assert.match(instagramStats.checkedAt, /^\d{4}-\d{2}-\d{2}$/)
  assert.ok(instagramStats.period && instagramStats.source)
  assert.deepEqual(instagramStats.totals.map(statText), ['58.3K', '9.6M', '7M', '959K', '1.1M', '75.5K', '2.6%'])
  for (const g of instagramStats.audience) assert.ok(g.rows.reduce((t, [, n]) => t + n, 0) <= 100, g.key)
})

test('every page named in the menu exists', () => {
  const files = { about: 'About', watch: 'Watch', work: 'Work', beyond: 'Beyond' }
  for (const r of routes.filter((x) => !x.hidden)) {
    assert.ok(photoByName(r.photo), `${r.key}: the menu photo "${r.photo}" is missing`)
    for (const p of r.pages || []) {
      const url = new URL(p.to, 'https://example.test')
      assert.equal(url.pathname, r.path, `${p.label} must stay in its own section`)
      const chapter = url.searchParams.get('chapter')
      if (chapter) {
        assert.ok(chapterIds.has(chapter), `${p.label}: unknown chapter ${chapter}`)
        assert.ok(videos.some((v) => v.chapters.includes(chapter)), `${p.label}: no posts to show`)
      }
      const id = url.hash.slice(1)
      if (!id) continue
      const source = readFileSync(new URL(`../src/pages/${files[r.key]}.jsx`, import.meta.url), 'utf8')
      const parts = readFileSync(new URL('../src/components/InquiryBuilder.jsx', import.meta.url), 'utf8')
      assert.ok([source, parts].some((x) => x.includes(`id="${id}"`)) || studios.some((x) => x.id === id), `${p.label}: nothing has the id "${id}"`)
    }
  }
})
