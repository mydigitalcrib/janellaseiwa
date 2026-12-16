# The Janella Diaries

Janella Ihebuzor's (@janellaseiwa) personal website: a proposal by Stride Talent,
**not published**. Made on 8 December 2026 for Michelle (talent manager).

The site is an open ring binder lying on a blurred dark-red background, after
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
- **Scroll** (mouse wheel or trackpad) to turn the page. A page with more on it
  scrolls first (upper page, then lower page), then turns. On a phone, **swipe up**.
- Keys: ↓ ↑, Page Down / Page Up, Space. Or the arrows on the bottom line.
- **Calm** (top right): the spreads one under the other, no animation.
- **The background** (Janella, 16 Dec 2026): one flat plum, #6D4C55 (`--desk` in `index.css`, `desk`
  in `src/design/tokens.js`). It replaced the walnut table.
- **"Scroll to turn the pages" pop-up** (Michelle, 9 Dec 2026): shown once per browser to first-time
  visitors in the binder (`ScrollHint.jsx`); it closes on the first page turn, its button or Escape.
  To see it again, clear the site's data in the browser (key `jd-scroll-hint`).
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
| Photos still needed, fonts, sources | `src/content/assets.js` → `npm run manifest` |
| Colours, fonts, motion | `src/design/tokens.js` and `src/styles/index.css` |
| The binder (page turns, rings, sleeve) | `src/components/Binder.jsx`, `src/components/Layout.jsx` |
| The page kit (titles, index, photos, captions, buttons) | `src/components/Editorial.jsx` |
| The accent colour of the pages | `--accent` in `src/styles/index.css` (now Blushed Earth) |

## Rules this site keeps

- **All brand contact goes to Michelle** (michelle.s@stride-social.com), never to
  Janella's own email. The inquiry form builds a letter in the visitor's own email
  app: nothing is sent to any other service.
- Photos: 6 slots show stand-in screenshots from her public Instagram (Michelle's
  request, 9 Dec 2026, for the proposal only), cropped so no caption text shows and
  marked "From her Instagram". The other 4 slots (camera, motherhood, the two studios)
  are hidden until a photo arrives: give the slot a `photo` in `src/content/assets.js`
  and it appears. All of them wait for Janella's OK (`docs/ASSET-MANIFEST.md`). Never
  photos of her baby.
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
