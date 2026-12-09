// Optional Sanity hook (configuration only; no account has been created).
//
// To switch it on later:
//   1. Create a Sanity project (Michelle or Janella's account), dataset "production".
//   2. Add the schema types from cms/sanity/schema.js to the Sanity Studio.
//   3. Make the dataset readable for published documents, or add a read token
//      through a server function (never put a write token in the browser).
//   4. Put these in a .env file (and in Cloudflare Pages > Settings > Variables):
//        VITE_SANITY_PROJECT_ID=xxxxxxxx
//        VITE_SANITY_DATASET=production
//   5. Add https://<projectId>.apicdn.sanity.io to connect-src in public/_headers.
//
// Uses Sanity's HTTP query API directly, so no extra package is needed.

const env = (typeof import.meta !== 'undefined' && import.meta.env) || {}

export const cmsConfig = {
  projectId: env.VITE_SANITY_PROJECT_ID || '',
  dataset: env.VITE_SANITY_DATASET || 'production',
  apiVersion: '2025-01-01',
  get enabled() {
    return Boolean(this.projectId)
  },
}

export const queries = {
  videos: `*[_type == "video" && !(_id in path("drafts.**"))] | order(date desc){
    "id": id.current, platform, account, kind, url, embedId, date, title, caption,
    chapters, featured, fanFavourite, childPrivacy, brandTags, approval, observed
  }`,
}

async function query(groq) {
  const { projectId, dataset, apiVersion } = cmsConfig
  const url = `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Sanity ${res.status}`)
  const json = await res.json()
  return json.result
}

export async function fetchCmsContent() {
  if (!cmsConfig.enabled) return null
  const videos = await query(queries.videos)
  return { videos }
}
