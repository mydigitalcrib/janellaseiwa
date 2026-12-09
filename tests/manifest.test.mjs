// Asset manifest: everything the site shows is listed with its source, where it
// appears and whether it is approved; every placeholder the pages use is listed.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { buildManifest, photoPlaceholders } from '../src/content/assets.js'

const APPROVALS = new Set(['needs-photo', 'pending', 'cleared'])

test('every manifest entry is complete', () => {
  const m = buildManifest()
  const ids = m.map((e) => e.id)
  assert.equal(new Set(ids).size, ids.length, 'ids are unique')
  for (const e of m) {
    for (const k of ['id', 'type', 'source', 'placement', 'approval']) assert.ok(e[k], `${e.id}: missing ${k}`)
    assert.ok(APPROVALS.has(e.approval), `${e.id}: ${e.approval}`)
  }
})

test('nothing of Janella’s is marked cleared before she approves it', () => {
  for (const e of buildManifest()) {
    if (e.type.endsWith('embed') || e.type === 'photo-placeholder' || e.type === 'quote') assert.notEqual(e.approval, 'cleared', e.id)
  }
})

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? walk(p) : /\.(jsx?|mjs)$/.test(n) ? [p] : []
  })
}

test('every photo placeholder used on a page is in the manifest', () => {
  const known = new Set(photoPlaceholders.map((p) => p.id))
  for (const f of walk('src').filter((f) => !f.endsWith('assets.js'))) {
    const s = readFileSync(f, 'utf8')
    for (const q of s.match(/['"`]ph-[a-z]+(?:-[a-z]+)*['"`]/g) || []) {
      const id = q.slice(1, -1)
      assert.ok(known.has(id), `${f}: ${id} is not in the manifest`)
    }
    // contact sheets build their id from the studio id
    if (s.includes('ph-studio-${')) for (const s2 of ['ph-studio-censoredvisions', 'ph-studio-cipher']) assert.ok(known.has(s2))
  }
})
