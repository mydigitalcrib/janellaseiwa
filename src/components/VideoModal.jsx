// The viewer: a native <dialog> (focus stays inside, Esc closes, focus returns
// to the card). Posts with their own video file play right here. For the others
// the platform player loads only after the visitor presses "Load"; after that,
// other posts load straight away for the rest of the visit.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { site } from '../content/site.js'
import { kinds, mediaUrl } from '../content/videos.js'
import { embedSize, embedUrl, formatDate, platformLabel } from '../lib/embeds.js'
import { ArrowIcon, PlatformIcon } from './Decor.jsx'

const VideoModalContext = createContext({ open: () => {} })

export function useVideoModal() {
  return useContext(VideoModalContext)
}

export function VideoModalProvider({ children }) {
  const [state, setState] = useState({ list: [], index: -1 })
  const [allowed, setAllowed] = useState(!site.privacy.clickToLoadEmbeds)
  const opener = useRef(null)

  const open = useCallback((item, list, fromEl) => {
    const items = list && list.length ? list : [item]
    opener.current = fromEl || document.activeElement
    setState({ list: items, index: Math.max(0, items.findIndex((v) => v.id === item.id)) })
  }, [])

  const close = useCallback(() => {
    setState((s) => ({ ...s, index: -1 }))
    const el = opener.current
    if (el && document.contains(el)) setTimeout(() => el.focus(), 0)
  }, [])

  const step = useCallback((d) => setState((s) => ({ ...s, index: (s.index + d + s.list.length) % s.list.length })), [])

  const value = useMemo(() => ({ open }), [open])
  const item = state.index >= 0 ? state.list[state.index] : null

  return (
    <VideoModalContext.Provider value={value}>
      {children}
      <VideoDialog
        item={item}
        position={state.index + 1}
        total={state.list.length}
        allowed={allowed}
        onAllow={() => setAllowed(true)}
        onClose={close}
        onStep={step}
      />
    </VideoModalContext.Provider>
  )
}

function VideoDialog({ item, position, total, allowed, onAllow, onClose, onStep }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])

  const onKeyDown = (e) => {
    if (total < 2) return
    if (e.key === 'ArrowRight') onStep(1)
    if (e.key === 'ArrowLeft') onStep(-1)
  }

  // Hosted media keep their own shape: vertical by default, `ratio` for others.
  const [rw, rh] = (item?.ratio || '9 / 16').split('/').map(Number)
  const frame = { '--ratio': rw / rh }
  const size = item ? embedSize(item) : { width: 400, height: 720 }

  return (
    <dialog
      ref={ref}
      className="viewer viewer-post"
      aria-labelledby="video-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (!e.target.closest('video, img, iframe, a, button, p, h2, blockquote')) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      {item && (
        <>
          <div className="viewer-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id + String(allowed)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {item.file ? (
                  <video
                    src={mediaUrl(item.file)}
                    poster={item.poster ? mediaUrl(item.poster) : undefined}
                    className="viewer-media"
                    style={frame}
                    controls
                    autoPlay
                    playsInline
                    aria-label={`Video: ${item.title}`}
                  />
                ) : item.photo ? (
                  <img src={mediaUrl(item.photo)} alt={`Photo from the post: ${item.title}`} className="viewer-media" style={frame} />
                ) : allowed ? (
                  <iframe
                    src={embedUrl(item)}
                    title={`${platformLabel(item.platform)} player: ${item.title}`}
                    className="viewer-embed"
                    style={{ width: `min(${size.width}px, 92vw)`, height: `min(${size.height}px, 74dvh)` }}
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <div className="viewer-ask">
                    <p className="viewer-title">Press play on {platformLabel(item.platform)}</p>
                    <p>
                      This loads {platformLabel(item.platform)}’s own player, which may set cookies. Prefer not to? Open the post on{' '}
                      {platformLabel(item.platform)} instead.
                    </p>
                    <button type="button" onClick={onAllow} className="viewer-btn">
                      Load the player
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="viewer-notes">
            <p className="viewer-line">
              <PlatformIcon platform={item.platform} /> {platformLabel(item.platform)} {kinds[item.kind]}, {formatDate(item.date)}
            </p>
            <h2 id="video-dialog-title" className="viewer-title">
              {item.title}
            </h2>
            <blockquote>{item.caption}</blockquote>
            <p className="viewer-line">
              {item.account}
              {item.sponsor?.length > 0 && `, sponsored by ${item.sponsor.join(' and ')}`}
            </p>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="viewer-btn">
              Open on {platformLabel(item.platform)} <ArrowIcon direction="up-right" />
            </a>
          </div>

          <div className="viewer-bar">
            {total > 1 && (
              <div className="viewer-steps">
                <button type="button" onClick={() => onStep(-1)} aria-label="Previous post">
                  <ArrowIcon direction="left" />
                </button>
                <p aria-live="polite">
                  {position} / {total}
                </p>
                <button type="button" onClick={() => onStep(1)} aria-label="Next post">
                  <ArrowIcon />
                </button>
              </div>
            )}
            <button type="button" className="viewer-close" onClick={onClose}>
              Close
            </button>
          </div>
        </>
      )}
    </dialog>
  )
}
