// Every page, with its address, navigation label, diary-style tagline and the
// title/description that search engines and link previews see.

export const routes = [
  {
    path: '/',
    key: 'home',
    nav: 'Home',
    tagline: 'the front cover',
    title: 'The Janella Diaries · Janella Ihebuzor (@janellaseiwa)',
    description:
      "Family, motherhood and lifestyle stories from Janella Ihebuzor (@janellaseiwa): love and laughter, honest motherhood, family stories and a photographer's eye.",
  },
  {
    path: '/about',
    key: 'about',
    nav: 'About',
    tagline: 'the girl behind the diary',
    title: 'About Janella · The Janella Diaries',
    description:
      "Janella Ihebuzor's story: wife, new mum, photographer and founder of CensoredVisions and Cipher 5tudios. Her values, her creative eye and the people who shape her stories.",
  },
  {
    path: '/watch',
    key: 'watch',
    nav: 'Watch me',
    tagline: 'press play',
    title: 'Watch Me · Janella’s Reels and TikToks',
    description:
      'Janella’s sponsored Reels and TikToks and her studios’ work, by chapter, with the brands that fit each one.',
  },
  {
    path: '/work-with-me',
    key: 'work',
    nav: 'Work with me',
    tagline: "let's make something",
    title: 'Work With Janella · Brand partnerships',
    description:
      'Content pillars, formats, selected work and a brand inquiry for Janella Ihebuzor (@janellaseiwa). Partnerships through Michelle at Stride Talent.',
  },
  {
    path: '/beyond-the-camera',
    key: 'beyond',
    nav: 'Beyond the camera',
    tagline: 'the other side of the lens',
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
    description: 'Janella Ihebuzor’s media kit. Audience figures are shared on request through Stride Talent.',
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
