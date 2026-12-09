// Site-wide settings. Plain JavaScript so the build scripts and tests can read
// it too. Everything a non-developer might change lives in src/content/.

export const site = {
  brand: 'The Janella Diaries',
  name: 'Janella Ihebuzor',
  firstName: 'Janella',
  handle: '@janellaseiwa',
  // From her public bios (Instagram and TikTok, read 8 Dec 2026).
  niche: 'Family · motherhood · lifestyle',
  tagline: "Family, motherhood and lifestyle stories, told with laughter, honesty and a photographer's eye.",
  // "UK-based" is inferred from her businesses ("UK & abroad") and UK brand tags.
  // Janella to confirm before launch (see docs/LAUNCH-CHECKLIST.md).
  basedIn: 'UK',

  // All brand contact goes to Michelle. Never put Janella's own email here.
  contact: {
    name: 'Michelle',
    role: 'Talent manager, Stride Talent',
    email: 'michelle.s@stride-social.com',
    subjectPrefix: 'Janella Ihebuzor (@janellaseiwa)',
  },

  socials: [
    { platform: 'instagram', label: 'Instagram', handle: '@janellaseiwa', url: 'https://www.instagram.com/janellaseiwa/' },
    { platform: 'tiktok', label: 'TikTok', handle: '@janellaseiwa', url: 'https://www.tiktok.com/@janellaseiwa' },
  ],

  launch: {
    // 'proposal' until Michelle and Janella approve. While indexable is false,
    // every page carries noindex and robots.txt blocks crawlers.
    status: 'proposal',
    indexable: false,
    // Placeholder address; replace with the real one when it's chosen.
    siteUrl: 'https://janellaseiwa.pages.dev',
  },

  privacy: {
    // Hides every post that shows (or may show) her baby. On since 9 Dec 2026: the only
    // such posts left are two sponsored posts (videos.js), which Work with me names
    // without playing the video.
    hideChildPosts: true,
    // Embeds from Instagram/TikTok load only after the visitor presses "Load".
    clickToLoadEmbeds: true,
  },

  research: { observedAt: '2026-12-08' },
}
