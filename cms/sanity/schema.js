// Sanity schema types matching src/content/videos.js.
// Copy into a Sanity Studio's schemaTypes when the CMS is set up.
// Plain objects (no Sanity import), so this file works without the Sanity packages.

export const video = {
  name: 'video',
  title: 'Video / post',
  type: 'document',
  fields: [
    { name: 'id', title: 'ID', type: 'slug', validation: (r) => r.required() },
    { name: 'title', title: 'Title (editorial label)', type: 'string', validation: (r) => r.required() },
    { name: 'platform', type: 'string', options: { list: ['instagram', 'tiktok'] }, validation: (r) => r.required() },
    { name: 'account', type: 'string', initialValue: '@janellaseiwa' },
    { name: 'kind', type: 'string', options: { list: ['reel', 'post', 'video'] } },
    { name: 'url', title: 'Original post URL', type: 'url', validation: (r) => r.required() },
    { name: 'embedId', title: 'Post code (Instagram) or video ID (TikTok)', type: 'string' },
    { name: 'date', type: 'date' },
    { name: 'caption', title: 'Caption excerpt (her words)', type: 'text', rows: 3 },
    {
      name: 'chapters',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: ['love-and-laughter', 'motherhood', 'family-stories', 'creativity', 'exploration-era'] },
    },
    { name: 'featured', type: 'boolean', initialValue: false },
    { name: 'fanFavourite', type: 'boolean', initialValue: false },
    { name: 'childPrivacy', type: 'string', options: { list: ['none', 'check'] }, initialValue: 'check' },
    { name: 'brandTags', title: 'Accounts tagged (not partnerships)', type: 'array', of: [{ type: 'string' }] },
    { name: 'approval', type: 'string', options: { list: ['pending', 'approved'] }, initialValue: 'pending' },
    { name: 'observed', title: 'Date checked', type: 'date' },
  ],
}

export const analyticsSnapshot = {
  name: 'analyticsSnapshot',
  title: 'Analytics snapshot (private)',
  type: 'document',
  fields: [
    { name: 'platform', type: 'string', options: { list: ['instagram', 'tiktok'] } },
    { name: 'period', type: 'string' },
    { name: 'followers', type: 'number' },
    { name: 'reach', type: 'number' },
    { name: 'views', type: 'number' },
    { name: 'engagementRate', type: 'number' },
    { name: 'source', type: 'string' },
    { name: 'verifiedAt', type: 'date' },
    { name: 'publicVisibility', type: 'boolean', initialValue: false },
  ],
}

export const schemaTypes = [video, analyticsSnapshot]
