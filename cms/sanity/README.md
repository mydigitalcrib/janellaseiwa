# Optional: edit content in Sanity

Not switched on. No Sanity account or project exists for this site.

Today all content lives in plain files in `src/content/` (posts, chapters,
analytics). That is enough for a small site, and it keeps everything private and
in one place.

If Janella or Michelle later want a web editor:

1. Create a Sanity project in their own account (dataset `production`).
2. Add the two schema types in `schema.js` (`video`, `analyticsSnapshot`)
   to the Sanity Studio.
3. Allow public reads of published documents only. Never put a write token in the site.
4. Set `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` in a `.env` file and in
   the host's build settings.
5. Add `https://<projectId>.apicdn.sanity.io` to `connect-src` in `public/_headers`.

`client.js` then fetches from Sanity's HTTP API (no extra package). If a request
fails, the site keeps the local files (`src/lib/content.jsx`).
