// The Janella Diaries: design tokens (proposal, v0.1, 8 Dec 2026).
//
// One source of truth for colour, type, shape and motion. src/styles/index.css
// repeats the hex values inside Tailwind's @theme block (tests/tokens.test.mjs
// checks they match), and docs/BRAND-GUIDELINES.md explains how to use them.
//
// Palette: Michelle's reference swatch (designed by cindyroamingdesigns.com),
// used here as a proposal to refine once Janella has seen it.

export const palette = {
  burgundy: { name: 'Burgundy', hex: '#422020', cmyk: 'C49 M77 Y69 K67', css: '--color-burgundy' },
  blushedEarth: { name: 'Blushed Earth', hex: '#754F4D', cmyk: 'C41 M70 Y59 K28', css: '--color-blushed-earth' },
  roseBare: { name: 'Rose Bare', hex: '#9B756E', cmyk: 'C34 M57 Y51 K9', css: '--color-rose-bare' },
  nudeEmber: { name: 'Nude Ember', hex: '#BDA49B', cmyk: 'C25 M36 Y36 K0', css: '--color-nude-ember' },
  feathers: { name: 'Feathers', hex: '#A29A90', cmyk: 'C38 M35 Y41 K1', css: '--color-feathers' },
  silkIvory: { name: 'Silk Ivory', hex: '#E9E6DF', cmyk: 'C7 M7 Y10 K0', css: '--color-silk-ivory' },
  honeyGold: { name: 'Honey Gold', hex: '#947B50', cmyk: 'C36 M47 Y78 K13', css: '--color-honey-gold' },
  sagebound: { name: 'Sagebound', hex: '#7B745B', cmyk: 'C49 M45 Y68 K18', css: '--color-sagebound' },
  deepOlive: { name: 'Deep Olive', hex: '#433F2A', cmyk: 'C59 M57 Y81 K54', css: '--color-deep-olive' },
  velvetNight: { name: 'Velvet Night', hex: '#0E0E0F', cmyk: 'C75 M68 Y66 K84', css: '--color-velvet-night' },
}

// The desk behind the binder: the colour Janella sent (16 Dec 2026). Not one of the
// ten palette colours; text on it is Silk Ivory only. Same value as --desk in index.css.
export const desk = '#6D4C55'

// What each colour is for. Pink tones (Rose Bare, Nude Ember) are accents only:
// the page is ivory paper with burgundy, ink and gold doing most of the work.
export const roles = {
  paper: 'silkIvory',
  ink: 'velvetNight',
  heading: 'burgundy',
  mutedText: 'blushedEarth',
  accent: 'honeyGold',
  sticker: ['roseBare', 'nudeEmber', 'honeyGold', 'sagebound', 'feathers'],
  darkSurface: 'velvetNight',
  journal: 'deepOlive',
}

// Every text colour / background pair the site uses, with the WCAG level it
// must meet: 4.5 for body text, 3 for large display text (24px+, or 19px+ bold).
export const textPairs = [
  { fg: 'velvetNight', bg: 'silkIvory', min: 4.5, use: 'Body text on paper' },
  { fg: 'burgundy', bg: 'silkIvory', min: 4.5, use: 'Headings, links and buttons on paper' },
  { fg: 'deepOlive', bg: 'silkIvory', min: 4.5, use: 'Journal text on paper' },
  { fg: 'blushedEarth', bg: 'silkIvory', min: 4.5, use: 'Secondary text, captions, labels on paper' },
  { fg: 'honeyGold', bg: 'silkIvory', min: 3, use: 'Large display accents only (never body text)' },
  { fg: 'roseBare', bg: 'silkIvory', min: 3, use: 'Large display accents only (never body text)' },
  { fg: 'sagebound', bg: 'silkIvory', min: 3, use: 'Large display accents only (never body text)' },
  { fg: 'silkIvory', bg: 'burgundy', min: 4.5, use: 'Text on burgundy buttons and panels' },
  { fg: 'nudeEmber', bg: 'burgundy', min: 4.5, use: 'Soft text on burgundy' },
  { fg: 'silkIvory', bg: 'velvetNight', min: 4.5, use: 'Text on dark sections' },
  { fg: 'nudeEmber', bg: 'velvetNight', min: 4.5, use: 'Secondary text on dark sections' },
  { fg: 'feathers', bg: 'velvetNight', min: 4.5, use: 'Labels on dark sections' },
  { fg: 'honeyGold', bg: 'velvetNight', min: 4.5, use: 'Gold labels on dark sections' },
  { fg: 'silkIvory', bg: 'deepOlive', min: 4.5, use: 'Text on olive journal panels' },
  { fg: 'nudeEmber', bg: 'deepOlive', min: 4.5, use: 'Secondary text on olive' },
  { fg: 'silkIvory', bg: 'blushedEarth', min: 4.5, use: 'Text on blushed-earth stickers' },
  { fg: 'velvetNight', bg: 'nudeEmber', min: 4.5, use: 'Text on nude stickers and cards' },
  { fg: 'burgundy', bg: 'nudeEmber', min: 4.5, use: 'Headings on nude cards' },
  { fg: 'velvetNight', bg: 'feathers', min: 4.5, use: 'Text on feathers-grey cards' },
  { fg: 'velvetNight', bg: 'honeyGold', min: 4.5, use: 'Text on gold stickers' },
  { fg: 'velvetNight', bg: 'roseBare', min: 4.5, use: 'Text on rose stickers' },
  { fg: 'velvetNight', bg: 'sagebound', min: 3, use: 'Large text on sage stickers only' },
]

export const type = {
  display: { family: 'Fraunces Variable', use: 'Page titles and serif headings: light (weight 340–420), sharp (SOFT 0), tight tracking.' },
  condensed: { family: 'Anton', use: 'Section titles in tall condensed capitals; accent words in Blushed Earth. Never for body text.' },
  script: { family: 'Pinyon Script', use: 'One accent word per title (<em> inside a serif title, “Diaries”). Display sizes only (2rem and up).' },
  body: { family: 'Instrument Sans Variable', use: 'Body copy and long text.' },
  hand: { family: 'Caveat Variable', use: 'Small handwritten notes: Polaroid captions, annotations. Never for long text; min 1.25rem.' },
  label: { family: 'DM Mono', use: 'The menu line, running headers, kickers, buttons and chips (uppercase, wide tracking).' },
  scale: {
    kicker: '0.7rem / mono / 0.2em tracking / uppercase',
    body: '1rem–1.125rem / 1.6',
    lead: '1.25rem–1.5rem / 1.45',
    h3: '1.5rem–2rem',
    h2: 'clamp(2.2rem, 4.8vw, 3.9rem) condensed capitals',
    h1: 'clamp(3.25rem, 12vw, 9.5rem) light serif + script accent',
  },
}

export const shape = {
  // the open binder: square-cornered pages (3px) on a rounded board (14px)
  radius: { page: '3px', board: '14px', sheet: '0.7rem', card: '0.75rem', swatch: '0.6rem', button: '0', chip: '0' },
  shadow: {
    paper: '0 1px 0 rgba(14,14,15,.04), 0 10px 24px -12px rgba(66,32,32,.35)',
    lifted: '0 2px 0 rgba(14,14,15,.05), 0 22px 40px -18px rgba(66,32,32,.45)',
    sheet: '0 28px 60px -30px rgba(0,0,0,.9)',
  },
  rotation: 'Pages stay straight, like the reference. Nothing tilts.',
}

export const motion = {
  durations: { micro: 0.15, short: 0.3, medium: 0.6, pageTurn: 0.9, long: 1.1 },
  easings: { out: [0.22, 1, 0.36, 1], pop: [0.34, 1.56, 0.64, 1], pageTurn: [0.62, 0.02, 0.24, 1] },
  spring: { type: 'spring', stiffness: 260, damping: 20 },
  rules: [
    'The site is an open ring binder: two pages, one above and one below four silver rings. Scrolling past the end lifts the lower page over the rings (0.9s); its back becomes the new upper page.',
    'Everything respects prefers-reduced-motion (pages change instantly) and the "Calm" switch (one long page, no animation).',
    'No animation is needed to understand content; it only adds delight.',
    'Nothing flashes more than 3 times a second.',
  ],
}

// Each chapter has its own colour story.
export const chapterTones = {
  'love-and-laughter': { bg: 'burgundy', fg: 'silkIvory', accent: 'roseBare' },
  motherhood: { bg: 'nudeEmber', fg: 'velvetNight', accent: 'blushedEarth' },
  'family-stories': { bg: 'honeyGold', fg: 'velvetNight', accent: 'burgundy' },
  creativity: { bg: 'velvetNight', fg: 'silkIvory', accent: 'honeyGold' },
}

// WCAG relative luminance and contrast (used by the tests and the brand page).
export function luminance(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}

export function contrast(hexA, hexB) {
  const [hi, lo] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a)
  return (hi + 0.05) / (lo + 0.05)
}
