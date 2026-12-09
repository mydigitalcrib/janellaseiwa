// The posts used on the site. Michelle asked on 9 Dec 2026 for only Janella's
// ads (sponsored posts) plus her studios' work: her other posts were taken off
// (copy in _previous-designs/non-ad-posts-2026-12-09/). Posts without a `file`
// open the official Instagram/TikTok player, only after the visitor presses "Load".
//
// file/poster: a copy of the video kept in public/videos/, played on the site
// itself (tile preview + viewer). Michelle said on 9 Dec 2026 that Janella has
// given permission to use her videos on this site; downloaded that day from the
// public posts. Never posts that show her baby (childPrivacy 'check').
// Her studios' reels were downloaded on 9 Dec 2026 too, from the studios' public
// posts (Michelle asked for them to play on Selected work).
// ratio: the hosted video's shape when it isn't vertical ('16 / 9', '1 / 1').
// photo: a still from a photo post (no video), shown instead of a player.
// trimmed: the hosted copy is cut down from the post; the note says what was
// left out and why (the site plays only the copy, never the full post).
//
// sponsor: the brands that sponsored the post, as shown on the site. Michelle
// (Janella's manager) confirmed on 9 Dec 2026 which posts were sponsorships; only
// these appear under "Brand partnerships" on Work with me, with the brand named.
// (The posts carry no "Paid partnership" label on Instagram or TikTok: Meta's
// branded-content library and the TikTok posts were checked on 9 Dec 2026.)
// product: a plain category for the sponsored product ("Kitchen appliance").
// Any other brand tag (brandTags) is a tag only, never shown as a partner.
//
// Captions are her own words, copied from the public post on the date in
// `observed` and shortened with "…". Titles are ours (editorial labels).
//
// childPrivacy: 'check' = the post shows, or may show, her baby. Janella should
// confirm each one before launch; site.privacy.hideChildPosts hides them all.
// brandTags: accounts tagged in the caption. Tags are NOT confirmed partnerships.
// approval: 'pending' until Janella says the post can be featured.

const OBSERVED = '2026-12-08'

export const videos = [
  // Her sponsored posts (ads), confirmed by Michelle on 9 Dec 2026
  {
    id: 'ig-tough-pills',
    platform: 'instagram',
    account: '@janellaseiwa',
    kind: 'reel',
    url: 'https://www.instagram.com/janellaseiwa/reel/DfuXSRygE8V/',
    embedId: 'DfuXSRygE8V',
    date: '2026-11-14',
    title: 'One honest conversation',
    file: 'videos/ig-tough-pills.mp4',
    poster: 'videos/ig-tough-pills.jpg',
    sponsor: ['Mother Root'],
    product: 'Ginger drink',
    caption: 'Well..😭',
    chapters: ['love-and-laughter'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: ['@motherroot'],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'tt-cant-get-enough',
    platform: 'tiktok',
    account: '@janellaseiwa',
    kind: 'video',
    url: 'https://www.tiktok.com/@janellaseiwa/video/7675431962097503520',
    embedId: '7675431962097503520',
    date: '2026-08-18',
    title: 'How to kidnap me',
    file: 'videos/tt-cant-get-enough.mp4',
    poster: 'videos/tt-cant-get-enough.jpg',
    sponsor: ['innocent'],
    product: 'Fruit juice',
    caption: 'Can’t get enough! @innocent drinks',
    chapters: ['love-and-laughter'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: ['@innocentdrinks'],
    approval: 'pending',
    observed: '2026-12-09',
  },
  {
    id: 'ig-grandma-era',
    platform: 'instagram',
    account: '@janellaseiwa',
    kind: 'reel',
    url: 'https://www.instagram.com/janellaseiwa/reel/DglO_S1gZVv/',
    embedId: 'DglO_S1gZVv',
    date: '2026-12-05',
    title: 'Mum’s grandma era',
    // Sponsored, but it shows her baby: the brands are named on Work with me, the
    // video itself is not played there.
    sponsor: ['Johnson’s Baby', 'Tutti Bambini'],
    product: 'Baby care and nursery',
    caption: 'One of my favourite things this year is seeing my mum embracing her grandma era🥹',
    chapters: ['family-stories', 'motherhood'],
    featured: true,
    fanFavourite: true,
    childPrivacy: 'check',
    brandTags: ['@tuttibambiniuk', '@johnsonsbabyuk'],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'tt-grandma-era',
    platform: 'tiktok',
    account: '@janellaseiwa',
    kind: 'video',
    url: 'https://www.tiktok.com/@janellaseiwa/video/7715940781562907926',
    embedId: '7715940781562907926',
    date: '2026-12-05',
    title: 'Grandma era (the TikTok cut)',
    sponsor: ['Johnson’s Baby', 'Tutti Bambini'],
    product: 'Baby care and nursery',
    caption: 'One of my favourite things this year is seeing my grandma era🥹 #babyboy #newmum',
    chapters: ['family-stories'],
    featured: false,
    fanFavourite: true,
    childPrivacy: 'check',
    brandTags: ['@Johnson’s Baby', '@TuttiBambini'],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'ig-back-in-the-kitchen',
    platform: 'instagram',
    account: '@janellaseiwa',
    kind: 'reel',
    url: 'https://www.instagram.com/janellaseiwa/reel/DfSlAEJgRm7/',
    embedId: 'DfSlAEJgRm7',
    date: '2026-11-03',
    title: 'Back in the kitchen',
    file: 'videos/ig-back-in-the-kitchen.mp4',
    poster: 'videos/ig-back-in-the-kitchen.jpg',
    sponsor: ['Ninja', 'Hoover'],
    product: 'Kitchen appliances',
    trimmed:
      'The full post (0:49) shows her baby at 0:00–0:07 (also while she vacuums) and 0:32–0:40. The copy here keeps only 0:07.6–0:32 and 0:40.8–end: the cupboard, the air fryer, the food and her on the sofa (0:33, checked frame by frame). The same video is on her TikTok (7704017330002545942).',
    caption: 'I hadn’t cooked a proper meal in months and I can’t explain it but it just feels right!',
    chapters: ['family-stories'],
    featured: false,
    fanFavourite: false,
    // 'none' for the copy the site plays (trimmed, no baby). The full post does show him.
    childPrivacy: 'none',
    brandTags: ['@ninjakitchen', '@hoover_uk'],
    approval: 'pending',
    observed: OBSERVED,
  },

  // Her studios
  {
    id: 'cipher-moments-others-miss',
    platform: 'instagram',
    account: '@cipher.5tudios',
    kind: 'reel',
    url: 'https://www.instagram.com/cipher.5tudios/reel/Dd4eUl2IvMz/',
    embedId: 'Dd4eUl2IvMz',
    date: '2026-09-29',
    title: 'The moments others might miss',
    file: 'videos/cipher-moments-others-miss.mp4',
    poster: 'videos/cipher-moments-others-miss.jpg',
    caption:
      'Whether we’re behind a professional camera or creating cinematic content on an iPhone, we’re always looking for the moments others might miss…',
    chapters: ['creativity'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: [],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'cipher-iphone-wedding',
    platform: 'instagram',
    account: '@cipher.5tudios',
    kind: 'reel',
    url: 'https://www.instagram.com/cipher.5tudios/reel/DYnBIEqAzSt/',
    embedId: 'DYnBIEqAzSt',
    date: '2026-05-21',
    title: 'A wedding, shot on an iPhone',
    file: 'videos/cipher-iphone-wedding.mp4',
    poster: 'videos/cipher-iphone-wedding.jpg',
    ratio: '16 / 9',
    caption: 'We captured some of David & Eva’s wedding documentary-style using nothing but an iPhone…',
    chapters: ['creativity'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: [],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'cipher-first-year',
    platform: 'instagram',
    account: '@cipher.5tudios',
    kind: 'reel',
    url: 'https://www.instagram.com/cipher.5tudios/reel/DFnuvplMpDw/',
    embedId: 'DFnuvplMpDw',
    date: '2025-02-01',
    title: 'Cipher’s first year',
    file: 'videos/cipher-first-year.mp4',
    poster: 'videos/cipher-first-year.jpg',
    ratio: '16 / 9',
    caption: 'Wow! What a year it has been. 2024 was a great first year for Cipher! 🎉',
    chapters: ['creativity'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: [],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'cv-sanctification',
    platform: 'instagram',
    account: '@censoredvisions',
    kind: 'post',
    url: 'https://www.instagram.com/censoredvisions/p/DTa8xSkDmGl/',
    embedId: 'DTa8xSkDmGl',
    date: '2026-01-12',
    title: '‘SANCTIFICATION’',
    photo: 'videos/cv-sanctification.jpg',
    ratio: '3 / 4',
    caption: 'Project title: ‘SANCTIFICATION’ · Photography: @censoredvisions',
    chapters: ['creativity'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: [],
    approval: 'pending',
    observed: OBSERVED,
  },
  {
    id: 'cv-about-us',
    platform: 'instagram',
    account: '@censoredvisions',
    kind: 'reel',
    url: 'https://www.instagram.com/censoredvisions/reel/CrN9APvgZqS/',
    embedId: 'CrN9APvgZqS',
    date: '2023-04-19',
    title: 'A little bit about us',
    file: 'videos/cv-about-us.mp4',
    poster: 'videos/cv-about-us.jpg',
    ratio: '1 / 1',
    caption: 'A little bit about us!✨',
    chapters: ['creativity'],
    featured: false,
    fanFavourite: false,
    childPrivacy: 'none',
    brandTags: [],
    approval: 'pending',
    observed: OBSERVED,
  },
]

export const platforms = {
  instagram: { label: 'Instagram', short: 'IG' },
  tiktok: { label: 'TikTok', short: 'TT' },
}

export const kinds = {
  reel: 'Reel',
  post: 'Post',
  video: 'TikTok',
}

export function visibleVideos(list, { hideChildPosts = false } = {}) {
  return hideChildPosts ? list.filter((v) => v.childPrivacy !== 'check') : list
}

// Chapters that have at least one post visitors can see (so no link opens an empty list).
export const chaptersWithPosts = (list, privacy) => new Set(visibleVideos(list, privacy).flatMap((v) => v.chapters))

// Posts with their own video file come first, so brands see real videos first.
export const videosFirst = (a, b) => Number(Boolean(b.file)) - Number(Boolean(a.file))

export const mediaUrl = (path) => `${import.meta.env?.BASE_URL || '/'}${path}`

export function videoById(id) {
  return videos.find((v) => v.id === id) || null
}
