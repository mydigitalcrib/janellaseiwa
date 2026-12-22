// Asset manifest: every image, video, quote, font and graphic the site uses,
// with where it comes from, where it appears and whether it is approved.
// `npm run manifest` writes docs/ASSET-MANIFEST.md from this file.
//
// approval values:
//   'needs-photo'  placeholder on the page; Janella to supply an approved image
//   'pending'      real public content, waiting for Janella's OK to feature
//   'cleared'      free to use (open licence, or made for this site)
//
// Her photos are listed in photos.js; the slots below still wait for one, and show nothing
// on the site until then (Michelle, 9 Dec 2026).

import { photoFile, photos } from './photos.js'
import { videos } from './videos.js'

export const photoPlaceholders = [
  { id: 'ph-about-motherhood', placement: 'About, “New mum”', needed: 'Motherhood photo with no identifiable view of the baby (hands, silhouette, from behind)', ratio: '4:5' },
]

export const otherAssets = [
  {
    id: 'og-image',
    type: 'graphic',
    source: 'Made for this site (scripts/make-og-image.py): typographic, no photos',
    placement: 'Link previews (og:image)',
    approval: 'cleared',
    note: 'Swap for a designed image with an approved photo before launch, if wanted.',
  },
  { id: 'favicon', type: 'graphic', source: 'Made for this site: gold sparkle on burgundy', placement: 'Browser tab', approval: 'cleared' },
  { id: 'sparkle-and-stickers', type: 'graphic', source: 'Drawn in code for this site (SVG and CSS)', placement: 'Everywhere', approval: 'cleared' },
  {
    id: 'palette',
    type: 'palette',
    source: 'Michelle’s reference swatch, designed by cindyroamingdesigns.com',
    placement: 'All colours',
    approval: 'pending',
    note: 'Proposal: confirm with Janella; credit the swatch’s designer in the brand guidelines.',
  },
  { id: 'font-fraunces', type: 'font', source: 'Fraunces (Undercase Type), SIL Open Font License, bundled via @fontsource', placement: 'Headlines', approval: 'cleared' },
  { id: 'font-instrument-sans', type: 'font', source: 'Instrument Sans (Instrument), SIL Open Font License, bundled', placement: 'Body text', approval: 'cleared' },
  { id: 'font-caveat', type: 'font', source: 'Caveat (Impallari Type), SIL Open Font License, bundled', placement: 'Handwritten notes', approval: 'cleared' },
  { id: 'font-dm-mono', type: 'font', source: 'DM Mono (Colophon), SIL Open Font License, bundled', placement: 'Labels', approval: 'cleared' },
  { id: 'font-anton', type: 'font', source: 'Anton (The Anton Project Authors), SIL Open Font License, bundled', placement: 'Section titles (condensed capitals)', approval: 'cleared' },
  { id: 'font-pinyon-script', type: 'font', source: 'Pinyon Script (The PinyonScript Project Authors), SIL Open Font License, bundled', placement: 'Script accents (“Diaries”, accent words in titles)', approval: 'cleared' },
  {
    id: 'caption-quotes',
    type: 'quote',
    source: 'Janella’s own public captions (Instagram/TikTok), each linked to its post',
    placement: 'About, Chapters, stickers, Easter eggs',
    approval: 'pending',
  },
  {
    id: 'cipher-testimonials',
    type: 'quote',
    source: 'Client testimonials published on cipher5tudios.com',
    placement: 'Beyond the Camera',
    approval: 'pending',
    note: 'Ask Janella to confirm the studio is happy for them to appear here.',
  },
]

// when the copy in public/videos/ was downloaded
const formatObserved = (v) => (v.observed === '2026-12-16' ? '16 Dec 2026' : '9 Dec 2026')

export function buildManifest() {
  const supplied = Object.values(photos).map((p) => ({
    id: `photo-${p.name}`,
    type: 'photo',
    source: `Sent by Janella, 17 Dec 2026 (web copy: public/${photoFile(p)})`,
    placement: 'Pages of the binder and the photo viewer',
    approval: 'pending',
    note: `Shows: ${p.alt}.${p.people ? ` Also in it: ${p.people}.` : ''} Metadata removed.`,
  }))
  const slots = photoPlaceholders.map((p) => ({
    id: p.id,
    type: 'photo-placeholder',
    source: 'Janella to supply (or approve from her own archive)',
    placement: p.placement,
    approval: 'needs-photo',
    note: `${p.needed} (${p.ratio})`,
  }))
  const embeds = videos.map((v) => ({
    id: v.id,
    type: v.file ? 'video-file' : v.photo ? 'photo-file' : v.platform === 'tiktok' ? 'tiktok-embed' : 'instagram-embed',
    source: v.file ? `${v.url} (copy in public/${v.file}, still frame public/${v.poster})` : v.photo ? `${v.url} (copy in public/${v.photo})` : v.url,
    placement: 'Watch Me' + (v.featured ? ', Home (featured)' : '') + ` · chapters: ${v.chapters.join(', ')}`,
    approval: v.approval,
    note: [
      v.file
        ? `${v.account}, posted ${v.date}. Hosted copy, downloaded ${formatObserved(v)}: Michelle says Janella has given permission to use her videos on this site.`
        : v.photo
          ? `${v.account}, posted ${v.date}. One photo from the post, downloaded ${formatObserved(v)}; chosen by Janella or Michelle for Selected work.`
        : `${v.account}, posted ${v.date}. Not hosted: official player, loads on click.`,
      v.trimmed ? `Trimmed copy: ${v.trimmed}` : '',
      v.childPrivacy === 'check' ? 'Shows or may show her baby: Janella to confirm.' : '',
      v.sponsor?.length
        ? `Sponsored by ${v.sponsor.join(' and ')} (confirmed by Michelle, 9 Dec 2026)${v.file ? '; shown on Work with me' : '; brands named on Work with me, video not played there (shows her baby)'}.`
        : '',
      v.brandTags.length && !v.sponsor?.length ? `Tags ${v.brandTags.join(', ')} (tags only, not confirmed partnerships).` : '',
    ]
      .filter(Boolean)
      .join(' '),
  }))
  return [...supplied, ...slots, ...embeds, ...otherAssets]
}
