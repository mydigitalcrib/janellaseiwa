// Design tokens: the stylesheet uses exactly the palette in tokens.js, and every
// colour pairing we allow for text meets its contrast minimum (WCAG 2.2).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { desk, palette, textPairs, contrast } from '../src/design/tokens.js'

const css = readFileSync('src/styles/index.css', 'utf8')

test('the palette has Michelle’s ten colours', () => {
  assert.equal(Object.keys(palette).length, 10)
})

test('index.css @theme matches tokens.js', () => {
  for (const [key, c] of Object.entries(palette)) {
    const m = css.match(new RegExp(`${c.css}:[ \\t]*(#[0-9A-Fa-f]{6})`))
    assert.ok(m, `${key}: ${c.css} missing from index.css`)
    assert.equal(m[1].toUpperCase(), c.hex.toUpperCase(), key)
  }
})

test('every allowed text pairing meets its contrast minimum', () => {
  for (const p of textPairs) {
    const ratio = contrast(palette[p.fg].hex, palette[p.bg].hex)
    assert.ok(ratio >= p.min, `${p.fg} on ${p.bg}: ${ratio.toFixed(2)} < ${p.min} (${p.use})`)
  }
})

test('the menu line and page counter are readable on the desk', () => {
  // Janella's plum, the same value in both files, with silk ivory text on it
  assert.equal(css.match(/--desk:\s*(#[0-9A-Fa-f]{6})/)?.[1].toUpperCase(), desk.toUpperCase())
  assert.ok(contrast(palette.silkIvory.hex, desk) >= 4.5)
})

test('fonts named in the stylesheet are bundled, not fetched', () => {
  assert.doesNotMatch(css, /fonts\.googleapis|fonts\.gstatic|@import\s+url\(/)
  const main = readFileSync('src/main.jsx', 'utf8')
  for (const pkg of ['fraunces', 'instrument-sans', 'caveat', 'dm-mono', 'anton', 'pinyon-script']) assert.match(main, new RegExp(`@fontsource(-variable)?/${pkg}`), pkg)
})
