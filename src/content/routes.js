// Every page, with its address, navigation label, diary-style tagline and the
// title/description that search engines and link previews see. `photo` and `pages` are
// what the menu shows under a section; a page's #name is the id of that page.

export const routes = [
  {
    path: '/',
    key: 'home',
    nav: 'Home',
    tagline: 'the front cover',
    photo: 'diner',
    title: 'The Janella Diaries · Janella Ihebuzor (@janellaseiwa)',
    description:
      'Janella Ihebuzor (@janellaseiwa) makes family, motherhood and lifestyle videos on Instagram and TikTok. She also runs two photography studios.',
  },
  {
    path: '/about',
    key: 'about',
    nav: 'About',
    tagline: 'the girl behind the diary',
    photo: 'lift',
    pages: [
      { label: 'About Janella', to: '/about' },
      { label: 'Diary timeline', to: '/about#timeline' },
      { label: 'Life together', to: '/about#together' },
      { label: 'Loose prints', to: '/about#album' },
    ],
    title: 'About Janella · The Janella Diaries',
    description:
      "About Janella Ihebuzor: wife, new mum, photographer and founder of CensoredVisions and Cipher 5tudios.",
  },
  {
    path: '/watch',
    key: 'watch',
    nav: 'Watch me',
    tagline: 'press play',
    photo: 'sofa',
    pages: [
      { label: 'All posts', to: '/watch' },
      { label: 'Love & Laughter', to: '/watch?chapter=love-and-laughter' },
      { label: 'Family Stories', to: '/watch?chapter=family-stories' },
      { label: 'Creativity', to: '/watch?chapter=creativity' },
    ],
    title: 'Watch Me · Janella’s Reels and TikToks',
    description:
      'Janella’s sponsored Reels and TikToks and her studios’ work, by chapter, with the brands that fit each one.',
  },
  {
    path: '/work-with-me',
    key: 'work',
    nav: 'Work with me',
    tagline: "let's make something",
    photo: 'headshot',
    pages: [
      { label: 'Why brands love her', to: '/work-with-me' },
      { label: 'Brand partnerships', to: '/work-with-me#partnerships' },
      { label: 'Selected work', to: '/work-with-me#selected' },
      { label: 'Audience numbers', to: '/work-with-me#media-kit' },
      { label: 'Start an inquiry', to: '/work-with-me#inquiry' },
    ],
    title: 'Work With Janella · Brand partnerships',
    description:
      'Content pillars, formats, selected work and a brand inquiry for Janella Ihebuzor (@janellaseiwa). Partnerships through Michelle at Stride Talent.',
  },
  {
    path: '/beyond-the-camera',
    key: 'beyond',
    nav: 'Beyond the camera',
    tagline: 'the other side of the lens',
    photo: 'camera',
    pages: [
      { label: 'Behind the camera', to: '/beyond-the-camera' },
      { label: 'CensoredVisions', to: '/beyond-the-camera#censoredvisions' },
      { label: 'Cipher 5tudios', to: '/beyond-the-camera#cipher' },
      { label: 'Kind words', to: '/beyond-the-camera#kind-words' },
    ],
    title: 'Beyond the Camera · Janella’s photography and studios',
    description:
      'Janella behind the lens: CensoredVisions, her creative agency, and Cipher 5tudios, her photography and short-form video studio.',
  },
  {
    path: '/media-kit',
    key: 'mediakit',
    nav: 'Media kit',
    hidden: true,
    alwaysNoindex: true,
    tagline: 'for brands',
    title: 'Media Kit · Janella Ihebuzor (@janellaseiwa)',
    description: 'Janella Ihebuzor’s media kit. Her Instagram figures, formats and contact at Stride Talent.',
  },
]

export const notFound = {
  key: 'notfound',
  title: 'Page not found · The Janella Diaries',
  description: 'This page of the diary is missing.',
}

export function findRoute(pathname) {
  const clean = pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'
  return routes.find((r) => r.path === clean) || null
}
