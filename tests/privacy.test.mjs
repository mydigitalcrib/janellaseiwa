// Privacy and contact rules (Michelle, 8 Dec 2026): brand contact always goes to
// Michelle at Stride Talent, never to Janella's own email; no family details the
// family hasn't chosen to share on the site.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { createHash } from 'node:crypto'
import { site } from '../src/content/site.js'
import { buildInquiry, emptyInquiry } from '../src/lib/inquiry.js'

const MICHELLE = 'michelle.s@stride-social.com'
const TEXT = new Set(['.js', '.jsx', '.mjs', '.css', '.html', '.svg', '.txt', '.json', '.md', '.py', '.xml', ''])

function files(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? files(p) : TEXT.has(extname(name)) ? [p] : []
  })
}
const shipped = [...files('src'), ...files('public'), ...files('cms'), 'index.html']
const read = (p) => readFileSync(p, 'utf8')

test('the only email address on the site is Michelle’s', () => {
  for (const f of shipped) {
    const found = read(f).match(/[\w.+-]+@[\w-]+\.[\w.]+/g) || []
    for (const email of found) {
      if (/^[\w-]+@\d/.test(email)) continue // package versions like name@5.3.1
      assert.equal(email.toLowerCase(), MICHELLE, `${f}: unexpected address ${email}`)
    }
  }
})

test('no personal mailbox domains anywhere', () => {
  for (const f of shipped) assert.doesNotMatch(read(f), /gmail\.com|hotmail\.|yahoo\.|icloud\.com|outlook\.com/i, f)
})

test('contact and the inquiry letter go to Michelle', () => {
  assert.equal(site.contact.email, MICHELLE)
  const letter = buildInquiry({ ...emptyInquiry, brand: 'Test brand', name: 'Sam', email: 'sam@brand.test', type: 'Paid partnership', message: 'Hello' }, site.contact)
  assert.ok(letter.mailto.startsWith(`mailto:${MICHELLE}`), letter.mailto)
})

// The words themselves stay out of this (public) repository: only their SHA-256
// fingerprints are here: her husband's first name and three sensitive family hashtags.
const FAMILY_WORDS = new Set([
  '01b649b97065babd21ff73c3fe96612362d3fad6cfdf4d1289a9a04227745810', // her husband's name
  '40004c1967bf8d1eb55f3786706928ff3a1616b29d5fbcb290ac83b95ae65ed3', // family hashtag
  '8ce38026aa9cfbfc50672269df7228a3f40a82d3821a97183fcecd10786968f3', // family hashtag
  'f2bb66ced5652d939701bde91eaf08694dc4c3589dbfdbc25455f197ef45e24e', // family hashtag (her spelling)
])
const sha256 = (w) => createHash('sha256').update(w).digest('hex')

test('family privacy: no husband name, no sensitive family tags', () => {
  for (const f of shipped) {
    const words = new Set(read(f).toLowerCase().match(/[a-z]+/g) || [])
    for (const w of words) assert.ok(!FAMILY_WORDS.has(sha256(w)), `${f}: her husband is only "her husband", and family hashtags stay off the site`)
  }
})

test('brands are named only from the sponsorships in videos.js', () => {
  // Michelle confirmed on 9 Dec 2026 which posts were sponsored (videos.js `sponsor`).
  // Pages never write a brand name themselves: they show it from that data.
  const brands = /mother\s?root|ninja|hoover|tutti\s?bambini|johnson|innocent/i
  for (const f of shipped.filter((f) => !f.endsWith('videos.js') && !f.endsWith('assets.js'))) {
    assert.doesNotMatch(read(f), brands, `${f}: name brands through videos.js sponsor, not in page code`)
  }
})

test('the site is not indexable while it is a proposal', () => {
  assert.equal(site.launch.status, 'proposal')
  assert.equal(site.launch.indexable, false)
  assert.match(read('index.html'), /<meta name="robots" content="noindex/)
})
