import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The Janella Diaries: plain static build (dist/). On GitHub Pages it lives under
// /janellaseiwa/: the publish workflow sets SITE_BASE (and SITE_URL) for that.
// `npm run build` also runs scripts/prerender-routes.mjs, which writes one
// index.html per page with its own title/description, plus robots.txt,
// sitemap.xml and 404.html.
export default defineConfig({
  base: process.env.SITE_BASE ? `${process.env.SITE_BASE.replace(/\/$/, '')}/` : '/',
  plugins: [react(), tailwindcss()],
  server: { port: 4470, strictPort: true },
  preview: { port: 4471, strictPort: true },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
  },
})
