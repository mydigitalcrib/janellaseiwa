// Writes docs/ASSET-MANIFEST.md from src/content/assets.js (npm run manifest).
import { writeFileSync } from 'node:fs'
import { buildManifest } from '../src/content/assets.js'

const label = { 'needs-photo': 'Needs a photo from Janella', pending: 'Waiting for Janella’s OK', cleared: 'Cleared' }
const cell = (s = '') => String(s).replace(/\|/g, '\|').replace(/\n/g, ' ')
const entries = buildManifest()
const groups = [
  ['Photos to supply (placeholders on the page)', (e) => e.type === 'photo-placeholder'],
  ['Her posts (official players, load on click)', (e) => e.type.endsWith('embed')],
  ['Words, graphics, fonts and colours', (e) => e.type !== 'photo-placeholder' && !e.type.endsWith('embed')],
]
const count = (a) => entries.filter((e) => e.approval === a).length

let md = `# Asset manifest

Everything The Janella Diaries shows, where it comes from, where it appears and
whether it is approved. Generated from \`src/content/assets.js\` by
\`npm run manifest\`; edit that file, not this one.

- ${entries.length} items: ${count('needs-photo')} need a photo, ${count('pending')} wait for Janella’s OK, ${count('cleared')} are cleared.
- Nothing of Janella’s (photos, posts, quotes) is used as cleared until she says so.
- Posts are never copied or hosted: the official Instagram/TikTok player loads only when a visitor presses “Load”.
`
for (const [title, test] of groups) {
  const rows = entries.filter(test)
  md += `\n## ${title} (${rows.length})\n\n| ID | Type | Source | Where it appears | Status | Notes |\n|---|---|---|---|---|---|\n`
  for (const e of rows) md += `| \`${cell(e.id)}\` | ${cell(e.type)} | ${cell(e.source)} | ${cell(e.placement)} | ${label[e.approval] || e.approval} | ${cell(e.note)} |\n`
}
writeFileSync('docs/ASSET-MANIFEST.md', md)
console.log(`docs/ASSET-MANIFEST.md: ${entries.length} items`)
