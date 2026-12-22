// Photos: both sizes exist, carry no location or camera data, and every name used on a page is real.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { album, photoByName, photoFile, photos as byName } from '../src/content/photos.js'

const photos = Array.isArray(byName) ? byName : Object.values(byName)
const names = new Set(photos.map((p) => p.name))

// The blocks a WebP file is made of ("VP8 ", "EXIF", "XMP "…).
function chunks(buf) {
  assert.equal(buf.toString('latin1', 0, 4) + buf.toString('latin1', 8, 12), 'RIFFWEBP')
  const out = []
  for (let p = 12; p + 8 <= buf.length; ) {
    const size = buf.readUInt32LE(p + 4)
    out.push(buf.toString('latin1', p, p + 4))
    p += 8 + size + (size % 2)
  }
  return out
}

test('every photo has its two sizes, light enough and without metadata', () => {
  assert.equal(names.size, photos.length, 'photo names are unique')
  for (const p of photos) {
    for (const small of [true, false]) {
      const file = `public/${photoFile(p, small)}`
      assert.ok(statSync(file).size < (small ? 150_000 : 450_000), `${file} is too heavy`)
      const found = chunks(readFileSync(file))
      for (const bad of ['EXIF', 'XMP ', 'ICCP']) assert.ok(!found.includes(bad), `${file} still has ${bad.trim()} data`)
    }
    assert.ok(p.alt && p.caption && p.w && p.h, `${p.name}: caption, description and size`)
  }
})

test('there are no stray files in the photos folder', () => {
  const expected = new Set(photos.flatMap((p) => [photoFile(p, true), photoFile(p, false)]))
  for (const f of readdirSync('public/photos')) assert.ok(expected.has(`photos/${f}`), `public/photos/${f} is not in photos.js`)
})

test('every photo named on a page exists', () => {
  for (const n of album) assert.ok(photoByName(n), n)
  const files = [...readdirSync('src/pages').map((f) => `src/pages/${f}`), ...readdirSync('src/components').filter((f) => f !== 'Photos.jsx').map((f) => `src/components/${f}`)]
  for (const file of files) {
    const src = readFileSync(file, 'utf8')
    const used = [...src.matchAll(/photo: '([\w-]+)'/g), ...src.matchAll(/<Pic name="([\w-]+)"/g)].map((m) => m[1])
    for (const m of src.matchAll(/list(?:=\{|: )\[([^\]]*)\]/g)) for (const n of m[1].matchAll(/'([\w-]+)'/g)) used.push(n[1])
    for (const n of used) assert.ok(names.has(n), `${file}: there is no photo "${n}"`)
  }
})
