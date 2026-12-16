// Asset manifest: every image, video, quote, font and graphic the site uses,
// with where it comes from, where it appears and whether it is approved.
// `npm run manifest` writes docs/ASSET-MANIFEST.md from this file.
//
// approval values:
//   'needs-photo'  placeholder on the page; Janella to supply an approved image
//   'pending'      real public content, waiting for Janella's OK to feature
//   'cleared'      free to use (open licence, or made for this site)
//
// `photo` on a placeholder: a stand-in screenshot from her public Instagram
// (Michelle asked for them on 9 Dec 2026, for the proposal only). Cropped so no
// caption text shows. Still 'pending' until Janella OKs them; never photos of
// her baby or of her mum's posts. Files are in public/photos/.

import { videos } from './videos.js'

const IG = 'https://www.instagram.com/janellaseiwa'

export const photoPlaceholders = [
  {
    id: 'ph-hero-portrait',
    placement: 'About, her story; media kit',
    needed: 'A portrait of Janella, smiling, natural light',
    ratio: '4:5',
    photo: { file: 'photos/ig-portrait-red.jpg', from: `${IG}/reel/DgN9HjXgo6L/`, shows: 'Janella talking to camera at home, in a red top', position: '50% 30%' },
  },
  {
    // Michelle asked on 9 Dec 2026 for her Instagram profile photo on the cover. The
    // public copy is only 150 px (scaled to 450): ask Janella for the original.
    id: 'ph-cover-profile',
    placement: 'Home cover',
    needed: 'Her current profile photo at full size (the public copy is 150 px)',
    ratio: '4:5',
    photo: { file: 'photos/ig-profile.jpg', from: `${IG}/ (profile photo)`, shows: 'Janella in a car, in a pink top (her Instagram profile photo)', position: '50% 40%' },
  },
  {
    id: 'ph-hero-couple',
    placement: 'Home cover; About, her story; Work with me',
    needed: 'Janella and her husband, a candid laughing moment',
    ratio: '1:1',
    photo: { file: 'photos/ig-couple-colour.jpg', from: `${IG}/p/Df97bVWgFvv/`, shows: 'Janella and her husband smiling outside a stone church', position: '50% 35%' },
  },
  {
    id: 'ph-about-portrait',
    placement: 'About, opening; Home, meet Janella',
    needed: 'Editorial portrait of Janella (tall)',
    ratio: '3:4',
    photo: { file: 'photos/ig-portrait-surprised.jpg', from: `${IG}/reel/DgimW-mAEto/`, shows: 'Janella with her hand over her mouth, mock-shocked', position: '50% 35%' },
  },
  {
    id: 'ph-about-couple',
    placement: 'About, opening and “Doing life together”; Home, meet Janella',
    needed: 'Couple photo, approved by both',
    ratio: '4:5',
    photo: { file: 'photos/ig-couple-bw.jpg', from: `${IG}/p/DgYSMtpgNg_/`, shows: 'Janella and her husband laughing, black and white', position: '50% 40%' },
  },
  { id: 'ph-about-motherhood', placement: 'About, “A new mum, in real time”', needed: 'Motherhood photo with no identifiable view of the baby (hands, silhouette, from behind)', ratio: '4:5' },
  { id: 'ph-about-camera', placement: 'About, “The photographer in the room”', needed: 'Janella holding a camera, or a behind-the-scenes shot', ratio: '1:1' },
  {
    id: 'ph-wedding',
    placement: 'Home, meet Janella',
    needed: 'A wedding or couple photo, approved by both',
    ratio: '4:5',
    photo: { file: 'photos/ig-bride-laughing.jpg', from: `${IG}/p/DgYSMtpgNg_/`, shows: 'Janella laughing in her wedding dress, her husband beside her', position: '30% 40%' },
  },
  { id: 'ph-studio-censoredvisions', placement: 'Beyond the Camera, CensoredVisions contact sheet (6 frames)', needed: 'Six portfolio frames from CensoredVisions, cleared with the people in them', ratio: '1:1' },
  { id: 'ph-studio-cipher', placement: 'Beyond the Camera, Cipher 5tudios contact sheet (6 frames)', needed: 'Six portfolio frames from Cipher 5tudios, cleared with the clients', ratio: '1:1' },
  {
    id: 'ph-work-portrait',
    placement: 'Work with me; media kit',
    needed: 'Professional portrait for brands',
    ratio: '4:5',
    photo: { file: 'photos/ig-selfie-smile.jpg', from: `${IG}/p/Df97bVWgFvv/`, shows: 'A smiling selfie of Janella', position: '50% 40%' },
  },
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
  const photos = photoPlaceholders.map((p) =>
    p.photo
      ? {
          id: p.id,
          type: 'photo-placeholder',
          source: `Stand-in: screenshot from her Instagram, ${p.photo.from} (public/${p.photo.file})`,
          placement: p.placement,
          approval: 'pending',
          note: `Shows: ${p.photo.shows}. Cropped so no caption text shows. Janella to OK it or send a better photo. Wanted: ${p.needed} (${p.ratio})`,
        }
      : {
          id: p.id,
          type: 'photo-placeholder',
          source: 'Janella to supply (or approve from her own archive)',
          placement: p.placement,
          approval: 'needs-photo',
          note: `${p.needed} (${p.ratio})`,
        },
  )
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
  return [...photos, ...embeds, ...otherAssets]
}

export function placeholderById(id) {
  return photoPlaceholders.find((p) => p.id === id) || null
}
