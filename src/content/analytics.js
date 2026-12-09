// Analytics: the data model for the media kit. EVERY value is a PLACEHOLDER
// until Janella shares her Instagram Insights / TikTok Analytics and Michelle
// verifies them. The public site hides this section while
// `publicVisibility` is false and shows a "request the media kit" button.
//
// To fill in a figure: replace placeholder() with
//   verified(value, { source: 'Instagram Insights export', verifiedAt: '2027-01-10' })
// and set status: 'verified' at the top once every figure shown is verified.

export function placeholder(label = 'PLACEHOLDER') {
  return { value: null, display: label, status: 'placeholder', source: null, verifiedAt: null }
}

export function verified(value, { display, source, verifiedAt }) {
  return { value, display: display ?? String(value), status: 'verified', source, verifiedAt }
}

export const analytics = {
  status: 'placeholder', // 'placeholder' | 'verified'
  publicVisibility: false, // keep false until Janella and Michelle approve
  period: placeholder('PLACEHOLDER: reporting period, e.g. last 30 days'),
  source: 'PLACEHOLDER: Instagram Insights + TikTok Analytics exports supplied by Janella',
  verifiedAt: null,
  verifiedBy: null,

  platforms: [
    {
      platform: 'instagram',
      handle: '@janellaseiwa',
      followers: placeholder(),
      reach: placeholder(),
      views: placeholder(),
      engagementRate: placeholder(),
      avgReelViews: placeholder(),
      saves: placeholder(),
      shares: placeholder(),
    },
    {
      platform: 'tiktok',
      handle: '@janellaseiwa',
      followers: placeholder(),
      reach: placeholder(),
      views: placeholder(),
      engagementRate: placeholder(),
      avgVideoViews: placeholder(),
      saves: placeholder(),
      shares: placeholder(),
    },
  ],

  demographics: {
    gender: [
      { label: 'Women', share: placeholder() },
      { label: 'Men', share: placeholder() },
    ],
    age: ['18–24', '25–34', '35–44', '45+'].map((label) => ({ label, share: placeholder() })),
    topCountries: [1, 2, 3].map((rank) => ({ rank, label: placeholder('PLACEHOLDER country'), share: placeholder() })),
    topCities: [1, 2, 3].map((rank) => ({ rank, label: placeholder('PLACEHOLDER city'), share: placeholder() })),
  },

  topContent: [1, 2, 3].map((rank) => ({
    rank,
    videoId: null,
    title: placeholder('PLACEHOLDER post'),
    views: placeholder(),
    engagementRate: placeholder(),
  })),

  campaigns: [1, 2].map((slot) => ({
    slot,
    brand: placeholder('PLACEHOLDER brand'),
    deliverables: placeholder('PLACEHOLDER deliverables'),
    reach: placeholder(),
    engagementRate: placeholder(),
    result: placeholder('PLACEHOLDER result, e.g. link clicks or code uses'),
  })),
}

// How engagement rate is calculated (shown on the page and used by the media kit).
export const engagementMethod = {
  byReach: {
    name: 'Engagement rate by reach (preferred)',
    formula: '(likes + comments + saves + shares) ÷ reach × 100',
    why: 'Uses the people who actually saw the post, so it is fair across follower counts. Needs Insights access.',
  },
  byFollowers: {
    name: 'Engagement rate by followers (public fallback)',
    formula: '(likes + comments) ÷ followers × 100',
    why: 'Only uses public numbers. Useful for quick comparisons; it understates content that travels beyond followers.',
  },
  rules: [
    'Use the same set of posts for every figure (for example, the last 12 feed posts, excluding paid boosts).',
    'Round to one decimal place and always state the period and the date checked.',
    'Never mix the two methods in one table.',
  ],
}

export function engagementRate({ likes = 0, comments = 0, saves = 0, shares = 0 }, base) {
  if (!base || base <= 0) return null
  const interactions = likes + comments + saves + shares
  return Math.round((interactions / base) * 1000) / 10
}

// Every metric object in the model, for checks and the "still placeholder" count.
export function allMetrics(node = analytics, out = []) {
  if (node && typeof node === 'object') {
    if ('status' in node && 'display' in node && 'value' in node) {
      out.push(node)
      return out
    }
    for (const v of Object.values(node)) allMetrics(v, out)
  }
  return out
}
