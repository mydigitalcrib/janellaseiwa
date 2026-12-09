// Content layer. The site reads everything from src/content/*.js. If a Sanity
// project is configured later (VITE_SANITY_PROJECT_ID in .env), videos
// are fetched from it and replace the local lists; anything missing
// falls back to the local files. Off by default: no requests leave the site.
import { createContext, useContext, useEffect, useState } from 'react'
import { videos as localVideos } from '../content/videos.js'
import { cmsConfig, fetchCmsContent } from '../../cms/sanity/client.js'

const ContentContext = createContext({ videos: localVideos, source: 'local' })

export function ContentProvider({ children }) {
  const [content, setContent] = useState({ videos: localVideos, source: 'local' })

  useEffect(() => {
    if (!cmsConfig.enabled) return undefined
    let cancelled = false
    fetchCmsContent()
      .then((remote) => {
        if (cancelled || !remote) return
        setContent({
          videos: remote.videos?.length ? remote.videos : localVideos,
          source: 'sanity',
        })
      })
      .catch(() => {
        /* keep local content */
      })
    return () => {
      cancelled = true
    }
  }, [])

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}
