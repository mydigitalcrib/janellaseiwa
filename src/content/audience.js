// Her Instagram figures, as sent with her feedback on 16 Dec 2026: "@janellaseiwa —
// Instagram stats. Checked 11 Dec 2026, last 30 days". Shown on Work with me and
// on /media-kit. To update: replace every figure together, and the two dates.
export const instagramStats = {
  handle: '@janellaseiwa',
  platform: 'Instagram',
  checkedAt: '2026-12-11',
  period: 'last 30 days',
  source: 'Instagram stats supplied by Janella and Michelle',
  totals: [
    { key: 'followers', label: 'Followers', value: 58262 },
    { key: 'views', label: 'Views', value: 9641333 },
    { key: 'viewers', label: 'Viewers', value: 7044179 },
    { key: 'engaged', label: 'Accounts engaged', value: 959031 },
    { key: 'interactions', label: 'Content interactions', value: 1061672 },
    { key: 'visits', label: 'Profile visits', value: 75527 },
    { key: 'engagement', label: 'Engagement rate per post', value: 2.6, unit: '%' },
  ],
  // shares of her audience, in percent
  audience: [
    { key: 'gender', label: 'Gender', rows: [['Women', 63.0], ['Men', 19.5]] },
    { key: 'age', label: 'Age', rows: [['25–34', 33.2], ['35–44', 25.0], ['18–24', 13.3], ['45–54', 12.9]] },
    { key: 'countries', label: 'Top countries', rows: [['United States', 34.4], ['United Kingdom', 14.2], ['Nigeria', 7.9], ['South Africa', 6.4]] },
  ],
  topCities: ['London', 'Lagos', 'Accra', 'New York', 'Cape Town'],
}

// 9641333 → "9.6M", 58262 → "58.3K"
export function compact(n) {
  return new Intl.NumberFormat('en-GB', { notation: 'compact', maximumFractionDigits: 1 }).format(n).toUpperCase()
}

export const statText = (s) => (s.unit ? `${s.value}${s.unit}` : compact(s.value))
