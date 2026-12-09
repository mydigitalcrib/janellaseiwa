# Deployment

## GitHub Pages (live since 9 Dec 2026)

Michelle asked on 9 Dec 2026 for the site to be pushed to the **public** repo
github.com/mydigitalcrib/janellaseiwa and shared as a link:
https://mydigitalcrib.github.io/janellaseiwa/ (still marked "proposal" and noindex).

- Every push to `main` rebuilds and republishes it (`.github/workflows/pages.yml`,
  a few minutes). Ask Michelle before each push.
- The site lives under `/janellaseiwa/`: the workflow sets `SITE_BASE` and `SITE_URL`.
  Links inside the site go through the router (`withBase()` in `src/lib/router.jsx`);
  files in `public/` through `import.meta.env.BASE_URL` (`mediaUrl()`).
- Michelle's internal notes stay on her computer only (gitignored): the launch
  checklist, research audit, asset manifest and media-kit draft in `docs/`.

## Cloudflare Pages (alternative, not set up)

1. Put the folder in a Git repository (GitHub), private or public as Michelle chooses.
   `.gitignore` already leaves out `node_modules/` and `dist/`.
2. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Build settings:
   - Framework preset: **None** (or Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `NODE_VERSION = 22` (any Node 20+ works),
     `SITE_URL = https://your-domain` (used for canonical links and the sitemap)
4. Deploy. Every push to the main branch redeploys.
5. Custom domain (optional): Pages project → Custom domains.

## What the build produces

- One `index.html` per page (`/about/`, `/watch/`…) with its own title and
  description, plus `404.html`, `robots.txt` and `sitemap.xml`
  (`scripts/prerender-routes.mjs`).
- While `site.launch.indexable` is `false`, every page says `noindex` and
  `robots.txt` disallows everything. Set `FORCE_NOINDEX=1` to keep a preview
  deployment out of search engines even after launch.
- `public/_headers` sets security headers for Cloudflare: a Content Security Policy
  that only allows frames from instagram.com and tiktok.com (the video players),
  long caching for `/assets/*`, and `noindex` on `/media-kit`.

## Other hosts

Any static host works (`dist/` is plain files). Two things to copy over: the
headers in `public/_headers`, and a fallback so unknown URLs show `404.html`.

## Optional content editing (Sanity)

`cms/sanity/` has a ready hook but **no account**. With a Sanity project, set
`VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`; the site then reads posts,
episodes and analytics from Sanity and falls back to the local files. See
`cms/sanity/README.md`.

## After deploying

- Open every page on a phone and a laptop; turn a few pages; try Calm mode.
- Check a post loads in the viewer (Instagram and TikTok players).
- Send a test inquiry and check it reaches Michelle.
