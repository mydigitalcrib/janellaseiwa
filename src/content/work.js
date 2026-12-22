// Work With Me: the brand-facing page. Pillars, formats, selected work, press
// and the inquiry options. Confirmed sponsorships live in videos.js (`sponsor`)
// and show on Work with me; other tagged brands are tags only, never partners.

// Janella's own words (sent 16 Dec 2026).
export const whyBrands = [
  {
    title: 'Creative by Nature',
    text: 'An eye for capturing moments and telling stories through a creative lens. Founder of Censored Visions and Cipher 5tudios.',
  },
  {
    title: 'Unfiltered & Real',
    text: 'From the chaos of motherhood to the realities of marriage, her honesty makes her content relatable and her audience feel connected.',
  },
  {
    title: 'Humour That Connects',
    text: 'Her natural wit and personality keep audiences entertained, making brand partnerships feel like part of the conversation, not an interruption.',
  },
  {
    title: 'Family at the Heart',
    text: 'Her husband and mum are familiar faces in her content, bringing personality, warmth and authentic family dynamics that audiences love.',
  },
]

// `type`: the choice it ticks in the inquiry (inquiryOptions.types)
export const formats = [
  { title: 'Instagram Reels', type: 'Instagram Reel', text: 'Short videos with her own voiceover.' },
  { title: 'TikTok videos', type: 'TikTok video', text: 'Couple and family videos made for TikTok.' },
  { title: 'Carousels', type: 'Carousel', text: 'Photo diaries and lists.' },
  { title: 'Story sets', type: 'Story set', text: 'Polls, questions and behind the scenes.' },
  { title: 'UGC and usage', type: 'UGC / usage', text: 'Content for your own channels; usage terms by agreement.' },
  { title: 'Photography and production', type: 'Event or campaign photography', text: 'Through Cipher 5tudios: photography and iPhone videography for events and campaigns.' },
]

// Her studios' own posts: each plays on the site (videos.js) and links to the
// original. Janella's selection (16 Dec 2026), newest first; Work with me shows the
// photo shoots on one page and the videos on the next.
export const selectedWork = [
  { title: 'Aniefiok & Patricia', by: 'Cipher 5tudios', year: '2026', what: 'Wedding photography.', videoId: 'cipher-aniefiok-patricia' },
  { title: '‘SANCTIFICATION’', by: 'CensoredVisions', year: '2025–26', what: 'Photography for a silk scarf collection campaign by designer @di.mimo__.', videoId: 'cv-sanctification' },
  { title: 'Wisdom for the wedding', by: 'CensoredVisions', year: '2024', what: 'A couple shoot.', videoId: 'cv-wisdom-for-the-wedding' },
  { title: 'Outta this world', by: 'CensoredVisions', year: '2022', what: 'The agency’s first shoot.', videoId: 'cv-outta-this-world' },
  { title: 'David & Eva’s wedding', by: 'Cipher 5tudios', year: '2026', what: 'A documentary-style wedding film captured on nothing but an iPhone.', videoId: 'cipher-iphone-wedding' },
  { title: 'Pilates with Jesus', by: 'Cipher 5tudios', year: '2025', what: 'A recap reel of @melonmekonen’s fitness event.', videoId: 'cipher-pilates-with-jesus' },
  { title: 'First year', by: 'Cipher 5tudios', year: '2024', what: 'The studio’s first year in one reel: conferences, launches and celebrations.', videoId: 'cipher-first-year' },
  { title: 'Drunk with New Wine', by: 'CensoredVisions', year: '2023', what: 'A short film, filmed by @se7enprod_.', videoId: 'cv-drunk-with-new-wine' },
  { title: 'The CensoredVisions launch', by: 'CensoredVisions', year: '2022', what: 'The animated film that launched the agency.', videoId: 'cv-launch-film' },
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

// Brand case studies: empty until Stride confirms past campaigns with results. Not shown
// on the site while they are placeholders (Michelle, 9 Dec 2026).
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
