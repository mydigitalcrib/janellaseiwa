# The Janella Diaries

Janella Ihebuzor's (@janellaseiwa) personal website, by Stride Talent. Made on
8 December 2026 for Michelle (talent manager); live at
https://mydigitalcrib.github.io/janellaseiwa/ (every push to `main` publishes it).

The site is an open ring binder lying on a flat plum background, after
Michelle's reference photo (9 Dec 2026): two pages at a time, one above and one
below four silver rings, the lower one in a clear plastic sleeve. Scrolling past the
end lifts the lower page over the rings; its back becomes the new upper page and the
next page appears below. The menu is one thin line at the top; the page counter is
on the bottom line. The previous designs are kept in `_previous-designs/` (not
part of the site).

## Open it (Michelle)

- In the Claude desktop app: ask Claude to open the `janella-website` preview
  (http://localhost:4470).
- Or in a terminal, in this folder: `npm install` (first time only), then `npm run dev`
  and open http://localhost:4470.

How to move around:
- **Scroll** to turn the page. The page follows a trackpad or a finger as it moves; let go too
  early and it falls back (`follow`, `settle`, `release` in `Binder.jsx`). One click of a mouse
  wheel is one page. On a phone the pages are one long page.
- Keys: ↓ ↑, Page Down / Page Up, Space. Or the bottom line: Back, a dot for every page, Next page.
- **The menu** (22 Dec 2026): one line across the top. Pointing at a section lets down a paper card with
  its pages; tablets and phones get a "Menu" button with the same list. The pages of each section are
  the `pages` in `src/content/routes.js` (a test checks that each one exists).
- **The pop-up at the start** (Michelle, 22 Dec 2026): "Scroll to turn the page", with a small binder that
  shows it, once per visit (`ScrollHint.jsx`). Scrolling, its button or Escape put it away and open the
  cover. A tag on the rail, "Scroll to turn", stays until the first page is turned. "How it works" in the
  bottom line brings the pop-up back. Phones get a short note instead. To see it all again, close the tab
  and open the site in a new one.
- **Labels by the mouse** (`PointerTip.jsx`): anything with `data-tip="…"` says what it does.
- **The front cover** (22 Dec 2026): Home starts as a closed leather diary, once per visit. It opens
  when the pop-up is put away, or when a visitor lifts it, clicks, scrolls or uses the keys; turning back past the
  first page closes it (`CoverLid.jsx`). Not with reduced motion, or on phones.
- **Bending pages**: a sheet curves while it turns (`src/lib/bend.js`): a copy of the page cut into 7 to 10
  hinged bands, thrown away on landing.
- **Section tabs** at the side turn over with the pages (`Tabs` in `Layout.jsx`); they need 38 px of free margin.
- **Materials**: leather, paper, chrome and window light in `src/assets/materials/` are rendered by
  `scripts/render-materials.py` (Python with numpy, scipy and Pillow). No stock images.
- **Page edges and corners**: pull the free edge or the folded corner over the rings to turn the page by
  hand, or click it.
- There is no "Calm" switch any more (Michelle, 22 Dec 2026). Visitors whose system asks for less motion
  still get pages that change without animation.
- **The background** (Janella, 16 Dec 2026): one flat plum, #6D4C55 (`--desk` in `index.css`, `desk`
  in `src/design/tokens.js`). It replaced the walnut table.
- **No scrolling inside a page** (Michelle, 9 Dec 2026): a page that is too long for its half of
  the binder shrinks its own text until it fits (`useFitPage` in `Binder.jsx`). On short screens
  (a laptop with browser bars and the taskbar) the pages get wider (`PAGE_AREA` in `Layout.jsx`),
  and phones always get the one-long-page layout (`useStacked` in `src/lib/prefs.jsx`).
- The menu line jumps to any page; at the end of a page the binder carries on to the next.

## Pages

Home · About · Watch me (her posts by chapter: Love & Laughter, Motherhood, Family
Stories, Creativity, with each chapter's brand fit; video viewer) · Work with me (pillars, formats, media kit, selected
work, inquiry letter; also a gold button in the top menu) · Beyond the camera
(CensoredVisions, Cipher 5tudios). "My Exploration Era" was removed on 9 Dec 2026 (no
content yet); a copy is in `_previous-designs/exploration-era-2026-12-09/`. The same day
the Chapters page was merged into Watch me, photo slots without a photo were hidden, and
the script words, repeated page labels and red caption boxes were removed, to make the
site easier for brands to follow (copies in `_previous-designs/chapters-and-decor-2026-12-09/`).
Hidden: `/media-kit` (her Instagram figures, formats and contact).

## Janella's feedback (16 Dec 2026)

Her own words are used as she sent them: the bio (`intro.bio` in `about.js`), "Digital creator &
storyteller" on the cover, and "Why brands love working with her" (`whyBrands` in `work.js`).
Index and list titles are all in the same serif. Selected work has her nine choices, photos on one
page and videos on the next. Her Instagram figures are in `src/content/audience.js`: to update them,
replace every figure together, and the dates.

## Her photos, and pages that answer back (22 Dec 2026)

Michelle sent Janella's own photos and asked for a much more interactive site.
- **Photos**: 17 of them, in `public/photos/` (two sizes each, no location or camera data). Name, crop focus,
  caption and description are in `src/content/photos.js`; `tests/photos.test.mjs` checks them. The Instagram
  screenshots are gone. Left out on purpose: anything showing her baby, readable plates or venue
  signs.
- **Photo strips** (`PhotoStrip` in `Photos.jsx`): point at a panel to open it, click it to see it whole. Lists beside
  a strip open its panels too (chapters on the cover, roles on About).
- **Viewer** (`PhotoViewer.jsx`, `VideoModal.jsx`): arrows, swipe, Escape.
- **Loose prints** (About): drag them around, or shuffle them.
- **Why brands love working with her** and the studios' project lists change the picture beside them.
- **The inquiry** is a letter with blanks to fill in; a format on Work with me opens it already chosen.
- Her Instagram figures count up the first time they are seen.

## Less "machine-made" (Michelle, 9 Dec 2026)

Michelle asked for everything that made the site look AI-made to go. Removed: the "From her
Instagram" stamp on photos, the "Source" links under quotes (the sources stay in the content
files and `docs/RESEARCH-AUDIT.md`), the (01) (02) numbers on lists, the "Proposal · not
published" labels, the empty case-study and press boxes, the Home mood board, the sparkles,
the Safelight switch and the three secrets (sticker burst, secret page, camera flash). The
wording was rewritten in plainer words, with the same facts.

## Where to change things

| What | File |
|---|---|
| Name, tagline, contact, launch switches, privacy switches | `src/content/site.js` |
| Posts shown on the site (and whether each is approved) | `src/content/videos.js` |
| Chapters (filters on Watch me, pillars on Work with me) | `src/content/chapters.js` |
| About page | `src/content/about.js` |
| Work with me (formats, selected work, inquiry options) | `src/content/work.js` |
| Her studios | `src/content/studios.js` |
| Media-kit numbers (placeholders) | `src/content/analytics.js` |
| Her photos (captions, descriptions, crop) | `src/content/photos.js` |
| Photos still needed, fonts, sources | `src/content/assets.js` → `npm run manifest` |
| Colours, fonts, motion | `src/design/tokens.js` and `src/styles/index.css` |
| The binder (page turns, rings, sleeve) | `src/components/Binder.jsx`, `src/components/Layout.jsx` |
| The leather cover, the bending pages | `src/components/CoverLid.jsx`, `src/lib/bend.js` |
| The page kit (titles, index, page layouts, buttons) | `src/components/Editorial.jsx` |
| Photo strips, loose prints, the photo viewer | `src/components/Photos.jsx`, `src/components/PhotoViewer.jsx` |
| The accent colour of the pages | `--accent` in `src/styles/index.css` (now Blushed Earth) |

## Rules this site keeps

- **All brand contact goes to Michelle** (michelle.s@stride-social.com), never to
  Janella's own email. The inquiry form builds a letter in the visitor's own email
  app: nothing is sent to any other service.
- Photos: only the ones Janella sent (`src/content/photos.js`), without location or camera data.
  Never photos of her baby. The originals never go in this repository.
- Only Janella's ads (sponsored posts) and her studios' work are on the site (Michelle,
  9 Dec 2026); her other posts and 3 non-ad TikTok files are kept in
  `_previous-designs/non-ad-posts-2026-12-09/`. 3 sponsored posts are hosted as files in
  `public/videos/` and shown under "Brand partnerships" on Work with me (Back in the
  kitchen, How to kidnap me, One honest conversation). Michelle said on
  9 Dec 2026 that Janella gave permission to use her videos on the site, and confirmed which
  posts were sponsorships (`sponsor` in `videos.js`; brands are named only from there).
  Back in the kitchen is trimmed so her baby never shows (`trimmed`). Her studios' four reels
  (Cipher 5tudios, CensoredVisions) and the SANCTIFICATION cover photo (`photo`) are hosted too
  and play on "Selected work" (Michelle, 9 Dec 2026); wide and square videos set `ratio`.
  Credits on other people's posts (YOUTHCON26, Graduation party) stay links only.
  They show as video tiles and play on the site. Add more by setting
  `file` and `poster` on a post in `src/content/videos.js`. All other posts are not copied:
  the official Instagram/TikTok player loads only after the visitor presses "Load".
- No identifiable details about her baby. Tagged brands are not partners.
- Analytics are placeholders and hidden from visitors.
- No tracking, no font services: fonts are bundled.
- Search engines are told not to index the site while it is a proposal.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Preview at http://localhost:4470 |
| `npm run build` | Build the site into `dist/` (one page per route, robots, sitemap) |
| `npm test` | Content, privacy, analytics, colour and build checks |
| `npm run check` | Build, then test |
| `npm run manifest` | Rewrite `docs/ASSET-MANIFEST.md` |

## Documents

- `docs/RESEARCH-AUDIT.md`: what her public pages say vs our interpretation, with sources.
- `docs/BRAND-GUIDELINES.md`: the binder idea, palette, contrast, type, motion.
- `docs/ASSET-MANIFEST.md`: every photo, post, quote and font, and its approval.
- `docs/MEDIA-KIT.md`: the media kit with placeholder metrics and the formula.
- `docs/LAUNCH-CHECKLIST.md`: everything that needs Janella's OK.
- `docs/DEPLOYMENT.md`: Cloudflare Pages steps (only when Michelle says so).

Stack: React 19, Vite, Tailwind CSS 4, Motion. Optional Sanity hook in `cms/sanity/`.
