// Official embed players for Instagram and TikTok. We never download or host
// the videos: the player is loaded from the platform, only after the visitor
// asks for it.

export function embedUrl(item) {
  if (item.platform === 'instagram') {
    const type = item.kind === 'post' ? 'p' : 'reel'
    return `https://www.instagram.com/${type}/${item.embedId}/embed/captioned/`
  }
  if (item.platform === 'tiktok') {
    return `https://www.tiktok.com/embed/v2/${item.embedId}?lang=en`
  }
  return null
}

// Natural size of each player, used to keep its shape on every screen.
export function embedSize(item) {
  if (item.platform === 'tiktok') return { width: 325, height: 740 }
  if (item.kind === 'post') return { width: 400, height: 640 }
  return { width: 400, height: 720 }
}

export function platformLabel(platform) {
  return platform === 'tiktok' ? 'TikTok' : 'Instagram'
}

export function formatDate(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  const d = new Date(`${iso}T12:00:00Z`)
  return new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(d)
}
