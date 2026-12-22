# The Janella Diaries: brand guidelines (proposal v0.3, 9 Dec 2026)

A proposal for Janella to react to, not a finished identity. The code version of
everything here is `src/design/tokens.js`; `src/styles/index.css` repeats the
colours for Tailwind and `npm test` checks they match.

## The idea: an open ring binder, two pages at a time

Michelle's reference (9 Dec 2026) is a ring-bound portfolio lying open on a blurred
dark-red background: one page above four silver rings, one page below them in a
clear plastic sleeve, both laid out like an editorial magazine.

- **The site is one open binder.** You always see two pages: the upper page and the
  lower page, with the rings across the middle. Scrolling past the end lifts the
  lower page over the rings; its back lands on top as the new upper page and the next
  page appears below. At the end of a section the binder carries on to the next one.
  A page with more on it scrolls first (upper page, then lower page).
- **The desk.** One flat plum, #6D4C55, the colour Janella chose on 16 Dec 2026
  (`--desk`). Text on it is Silk Ivory only. The binder board is Velvet Night; the edges
  of the pages already turned (above) and still to come (below) show behind.
- **The paper.** Silk Ivory with a fine grain. Upper pages have punched holes along
  their foot; lower pages sit in a sleeve with slots along the top.
- **The page layout** (`src/components/Editorial.jsx`): a small mono label in the
  corner in the accent colour ("CASE STUDIES / SINCE 2019" in the reference); a big
  light serif word, a slash and a script word in the accent colour ("WORK/Archive");
  a tiny slash-separated line of links or filters; an index down the side, all in the
  same serif (Janella, 16 Dec 2026); photos with tiny mono
  captions; tall condensed capitals with accent words; a coloured caption box; a mono
  paragraph with a big serif drop cap; a big serif + script mark ("Structured
  Presence").
- **One accent colour**, `--accent` in `src/styles/index.css`. It is Blushed Earth
  (#754F4D), the closest colour in Michelle's palette to the reference's red. To use
  the photo's brighter red instead, change that one line (and check its contrast).
- **The menu is a thin line** across the top: section names in the serif, a line under
  the one you are in, and a paper card with a photo and the section's pages when you
  point at one. The bottom line matches it: where you are, Back, dots, Next page.
- **Things explain themselves**: a pop-up at the start shows how to turn a page, and a
  small paper label by the mouse names what a thing does. Short, plain words.

What we avoid: a generic baby site, influencer link-in-bio templates, too much
pink, corporate stiffness.

## Colour

Michelle's palette, from a swatch designed by cindyroamingdesigns.com (credit kept
here; confirm the palette with Janella).

| Colour | HEX | CMYK | Role |
|---|---|---|---|
| Burgundy | #422020 | C49 M77 Y69 K67 | The blurred backdrop, the safelight joke |
| Blushed Earth | #754F4D | C41 M70 Y59 K28 | The accent (`--accent`): kickers, script words, accent words, caption boxes |
| Rose Bare | #9B756E | C34 M57 Y51 K9 | The backdrop glow, photo placeholders |
| Nude Ember | #BDA49B | C25 M36 Y36 K0 | The menu line, text on dark, cards |
| Feathers | #A29A90 | C38 M35 Y41 K1 | Rules, ruled paper, quiet cards |
| Silk Ivory | #E9E6DF | C7 M7 Y10 K0 | The paper |
| Honey Gold | #947B50 | C36 M47 Y78 K13 | The active menu line, the chosen contact-sheet frame |
| Sagebound | #7B745B | C49 M45 Y68 K18 | Photo placeholders (creativity, travel) |
| Deep Olive | #433F2A | C59 M57 Y81 K54 | Kept for later (journal pages) |
| Velvet Night | #0E0E0F | C75 M68 Y66 K84 | The desk, the binder board, body text, solid buttons |

Every page is Silk Ivory paper with Velvet Night text, like the reference; colour
comes from the accent, the photos and the caption boxes.

### Text pairings that pass (WCAG 2.2)

| Text on background | Contrast | Minimum | Use |
|---|---|---|---|
| Velvet Night on Silk Ivory | 15.48 | 4.5 | Body text on paper |
| Burgundy on Silk Ivory | 11.55 | 4.5 | Headings, links, buttons |
| Deep Olive on Silk Ivory | 8.50 | 4.5 | Journal text |
| Blushed Earth on Silk Ivory | 5.65 | 4.5 | Accent words, captions |
| Honey Gold / Rose Bare / Sagebound on Silk Ivory | 3.24 / 3.26 / 3.75 | 3 | **Large display text only** |
| Silk Ivory on Burgundy | 11.55 | 4.5 | Burgundy buttons and sheets |
| Nude Ember on Burgundy | 6.13 | 4.5 | Soft text on burgundy |
| Silk Ivory / Nude Ember on Velvet Night | 15.48 / 8.22 | 4.5 | Dark sheets, the menu line |
| Honey Gold on Velvet Night | 4.79 | 4.5 | Gold labels on dark |
| Silk Ivory on Deep Olive | 8.50 | 4.5 | Olive journal sheets |
| Velvet Night on Nude Ember / Honey Gold / Rose Bare | 8.22 / 4.79 / 4.74 | 4.5 | Stickers and cards |

## Type

All fonts are bundled with the site (no font services), all under the SIL Open
Font License.

| Role | Font | How |
|---|---|---|
| Page titles | Fraunces (variable, full axes) | Light (300), capitals, optical size 144 for the high-contrast look, tight tracking: "JANELLA/" |
| Script accent | Pinyon Script | One word after the slash in a title ("JANELLA/Diaries"), the big marks and small hints, in the accent colour |
| Section titles | Anton | Tall condensed capitals ("WHAT ARE YOU IN THE MOOD FOR?"); accent words in the accent colour |
| Body | Instrument Sans (variable) | 1–1.125rem, line height 1.6 |
| Labels and paragraphs | DM Mono | The menu, kickers, captions, buttons, chips and the drop-cap paragraphs: small capitals or small text, wide tracking |
| Notes | Caveat (variable) | The few handwritten notes left (menu taglines, the secrets). Never long text |

Scale: everything on a page is sized in em, so it grows and shrinks with its half of
the binder (between 10.5 and 17 px for 1em). Kicker 0.6em mono · title 3.3em ·
condensed headline 1.95em · index 1.1–1.35em · captions 0.56em · paragraphs 0.7em.

## Shape and texture

- Pages: 3px corners, a rendered paper texture, punched holes
  along the foot of upper pages, a plastic sleeve with slots on lower pages.
- The board: black leather with a thin Burgundy edge and a deep shadow. Four chrome rings on a
  brushed metal rail. The front cover: Burgundy leather, saddle stitching, the title in gold foil.
- Pages are cotton paper in Silk Ivory that dips towards the rings.
- Light: a window and a branch, always soft. Small accent text must keep 4.5:1 in its darkest shadow,
  which is why `--accent` is Blushed Earth with 15% Burgundy.
- Buttons and chips are square with a thin Velvet Night line, mono capitals.
- Pages stay straight, like the reference. Only the small passport stamps tilt.

## Motion

- The cover opens in 1.5 s, once per visit.
- Page turn: 1.05 s; the paper bends. The lower page lifts over the rings and lands on top
  (ease `[0.62, 0.02, 0.24, 1]`), with a soft shadow as it turns. One gesture turns
  one page; a fresh scroll is needed after reading to the end of a long page, so
  nobody skips pages by accident.
- Moving to another section turns the page too: the page you were reading turns
  over and the new section opens underneath (backwards, it turns back down).
- Turning: mouse wheel or trackpad, a swipe on phones, ↓ / ↑ / Page Down / Page Up /
  Space, or the arrows on the bottom line.
- Panels in a strip glide open (0.75 s).
- The page follows a trackpad or a finger, and falls back if the scroll stops short.
- A page's edge or corner lifts when pointed at, and can be pulled over the rings by hand.
- The closed cover leans a little towards the mouse.
- `prefers-reduced-motion`: pages change instantly, no cover.
- Nothing flashes more than three times a second.

## Voice

Funny first, honest second, warm always. Short sentences, British spelling, her own
words in quotation marks with a link to the post. Never invent facts, figures,
partnerships or quotes.

## Photography direction

Natural light, warm skin tones, real moments over posed ones. Editorial portraits of
Janella; candid couple moments; her behind the camera. **No identifiable photos of
her baby** (hands, silhouettes, from behind only), no locations or routines.
Photos run to the edge of the page, tall and side by side, never as small thumbnails in thin frames.
