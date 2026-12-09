// Work With Me: the brand-facing page. Pillars, formats, selected work, press
// and the inquiry options. Confirmed sponsorships live in videos.js (`sponsor`)
// and show on Work with me; other tagged brands are tags only, never partners.

export const whyBrands = [
  {
    title: 'Laughter that sells the story',
    text: 'Her humour makes everyday products feel like part of real life, not an ad break.',
    sticker: 'ha!',
  },
  {
    title: 'Honesty people trust',
    text: 'She shares the messy middle of marriage and motherhood and asks her community real questions.',
    sticker: 'real',
  },
  {
    title: 'A photographer’s eye',
    text: 'She founded two creative studios. Framing, light and storytelling come built in.',
    sticker: '✦',
  },
  {
    title: 'Family, three generations deep',
    text: 'Partner, baby and her mum: family stories that reach new mums, couples and grandparents alike.',
    sticker: '♡',
  },
]

export const formats = [
  { title: 'Instagram Reels', text: 'Story-led short video with her own voiceover and humour.' },
  { title: 'TikTok videos', text: 'Couple and family moments, native to TikTok.' },
  { title: 'Carousels', text: 'Photo diaries and honest lists, made to be saved.' },
  { title: 'Story sets', text: 'Polls, questions and behind-the-scenes in real time.' },
  { title: 'UGC and usage', text: 'Content for your own channels; usage terms by agreement.' },
  { title: 'Photography and production', text: 'Through Cipher 5tudios: photography and iPhone videography for events and campaigns.' },
]

// Her studios' own posts: each plays on the site (videos.js) and links to the
// original. Michelle asked on 9 Dec 2026 for the videos to play here.
export const selectedWork = [
  {
    title: '‘SANCTIFICATION’',
    by: 'CensoredVisions',
    year: '2025–26',
    what: 'Photography for a silk scarf collection campaign by designer @di.mimo__.',
    url: 'https://www.instagram.com/censoredvisions/p/DTa8xSkDmGl/',
    videoId: 'cv-sanctification',
  },
  {
    title: 'David & Eva’s wedding',
    by: 'Cipher 5tudios',
    year: '2026',
    what: 'A documentary-style wedding film captured on nothing but an iPhone.',
    url: 'https://www.instagram.com/cipher.5tudios/reel/DYnBIEqAzSt/',
    videoId: 'cipher-iphone-wedding',
  },
  {
    title: 'The moments others might miss',
    by: 'Cipher 5tudios',
    year: '2026',
    what: 'Event coverage: a violinist, a saxophonist and a ballet performance.',
    url: 'https://www.instagram.com/cipher.5tudios/reel/Dd4eUl2IvMz/',
    videoId: 'cipher-moments-others-miss',
  },
  {
    title: 'First year',
    by: 'Cipher 5tudios',
    year: '2024',
    what: 'The studio’s first year in one reel: conferences, launches and celebrations.',
    url: 'https://www.instagram.com/cipher.5tudios/reel/DFnuvplMpDw/',
    videoId: 'cipher-first-year',
  },
  {
    title: 'A little bit about us',
    by: 'CensoredVisions',
    year: '2023',
    what: 'The agency’s introduction: photography, creative direction and 3D animation.',
    url: 'https://www.instagram.com/censoredvisions/reel/CrN9APvgZqS/',
    videoId: 'cv-about-us',
  },
]

// Credits on other people's posts: linked, not copied (the posts are theirs).
export const credits = [
  {
    title: 'YOUTHCON26',
    by: 'Cipher 5tudios',
    year: '2026',
    what: 'Event photography, credited by speaker @niacerise.',
    url: 'https://www.instagram.com/niacerise/p/DZSVI3pDJaD/',
  },
  {
    title: 'Graduation party',
    by: 'Cipher 5tudios',
    year: '2026',
    what: 'Celebration coverage, credited by @ehi.anthonia.rogers.',
    url: 'https://www.instagram.com/ehi.anthonia.rogers/reel/Da-uFmLMqrw/',
  },
]

// Brand case studies: empty until Stride confirms past campaigns with results.
export const caseStudies = [
  { slot: 1, status: 'placeholder', note: 'Confirmed brand campaign: brief, content, results (PLACEHOLDER)' },
  { slot: 2, status: 'placeholder', note: 'Confirmed brand campaign: brief, content, results (PLACEHOLDER)' },
]

// No press coverage was found publicly on 8 Dec 2026.
export const press = [
  { slot: 1, status: 'placeholder', note: 'Press feature or podcast appearance (PLACEHOLDER)' },
]

// Inquiry builder choices.
export const inquiryOptions = {
  types: [
    'Instagram Reel',
    'TikTok video',
    'Carousel',
    'Story set',
    'UGC / usage',
    'Event or campaign photography',
    'Media kit request',
  ],
  pillars: ['Love & Laughter', 'Motherhood', 'Family Stories', 'Creativity', 'Not sure yet'],
  timings: ['As soon as possible', 'Within a month', 'In 1–3 months', 'Later this year', 'Just exploring'],
  budgets: ['Prefer to discuss', 'Under £1,000', '£1,000–£3,000', '£3,000–£7,500', '£7,500+'],
}
