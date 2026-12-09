// The viewer: a native <dialog> (focus stays inside, Esc closes, focus returns
// to the card). Posts with their own video file play right here. For the others
// the platform player loads only after the visitor presses "Load"; after that,
// other posts load straight away for the rest of the visit.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { site } from '../content/site.js'
import { chapterById } from '../content/chapters.js'
import { kinds, mediaUrl } from '../content/videos.js'
import { embedSize, embedUrl, formatDate, platformLabel } from '../lib/embeds.js'
import { chapterStyle } from './chapterStyles.js'
import { ArrowIcon, PlatformIcon, Sparkle } from './Decor.jsx'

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

  const style = item ? chapterStyle[item.chapters[0]] || chapterStyle.motherhood : chapterStyle.motherhood
  const size = item ? embedSize(item) : { width: 400, height: 720 }
  // Hosted media keep their own shape: vertical by default, `ratio` for others.
  const ratio = item?.ratio || '9 / 16'
  const [rw, rh] = ratio.split('/').map(Number)
  const upright = rh > rw
  const hosted = Boolean(item?.file || item?.photo)
  const frame = upright
    ? { height: 'min(720px, 74dvh)', aspectRatio: ratio, maxWidth: '100%', margin: '0 auto' }
    : { width: '100%', aspectRatio: ratio, maxHeight: '74dvh', margin: '0 auto' }

  return (
    <dialog
      ref={ref}
      className="video-dialog m-0 h-[100dvh] w-screen bg-transparent p-0 md:m-auto md:h-auto md:w-[min(1040px,94vw)]"
      aria-labelledby="video-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      {item && (
        <div className="relative flex h-full flex-col overflow-y-auto bg-silk-ivory md:max-h-[92vh] md:flex-row md:overflow-hidden md:rounded-[var(--radius-card)]">
          {/* Player side */}
          <div className={`relative flex shrink-0 items-center justify-center p-4 md:w-[55%] md:p-6 ${style.card}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id + String(allowed || hosted)}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="w-full"
                style={{ maxWidth: hosted && !upright ? '100%' : size.width }}
              >
                {item.file ? (
                  <div className="overflow-hidden rounded-2xl bg-velvet-night" style={frame}>
                    <video
                      src={mediaUrl(item.file)}
                      poster={item.poster ? mediaUrl(item.poster) : undefined}
                      className="h-full w-full object-contain"
                      controls
                      autoPlay
                      playsInline
                      aria-label={`Video: ${item.title}`}
                    />
                  </div>
                ) : item.photo ? (
                  <div className="overflow-hidden rounded-2xl bg-velvet-night" style={frame}>
                    <img src={mediaUrl(item.photo)} alt={`Photo from the post: ${item.title}`} className="h-full w-full object-contain" />
                  </div>
                ) : allowed ? (
                  <div className="overflow-hidden rounded-2xl bg-silk-ivory" style={{ height: `min(${size.height}px, 74dvh)` }}>
                    <iframe
                      src={embedUrl(item)}
                      title={`${platformLabel(item.platform)} player: ${item.title}`}
                      className="h-full w-full border-0"
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[9/14] max-h-[62dvh] w-full flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-current p-6 text-center">
                    <Sparkle className="size-10" twinkle />
                    <p className="font-display text-2xl font-semibold">Press play on {platformLabel(item.platform)}</p>
                    <p className={`max-w-xs text-sm ${style.soft}`}>
                      This loads {platformLabel(item.platform)}’s own player, which may set cookies. Prefer not to? Open the post on{' '}
                      {platformLabel(item.platform)} instead.
                    </p>
                    <button type="button" onClick={onAllow} className="btn btn-gold">
                      Load the player
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Details side */}
          <div className="flex flex-1 flex-col gap-4 p-6 md:overflow-y-auto md:p-8">
            <div className="flex items-start justify-between gap-4">
              <p className="kicker flex items-center gap-2">
                <PlatformIcon platform={item.platform} /> {platformLabel(item.platform)} {kinds[item.kind]} · {formatDate(item.date)}
              </p>
              <button type="button" onClick={onClose} className="chip shrink-0 text-burgundy" aria-label="Close the viewer">
                Close ✕
              </button>
            </div>
            <h2 id="video-dialog-title" className="display-md">
              {item.title}
            </h2>
            <blockquote className="border-l-4 border-honey-gold pl-4 font-display text-xl italic leading-snug text-velvet-night">
              {item.caption}
              <footer className="mt-2 font-sans text-sm not-italic text-blushed-earth">{item.account}</footer>
            </blockquote>
            {item.sponsor?.length > 0 && (
              <p className="font-mono text-xs uppercase tracking-wider text-burgundy">Sponsored by {item.sponsor.join(' × ')}</p>
            )}
            <ul className="flex flex-wrap gap-2" aria-label="Chapters">
              {item.chapters.map((c) => (
                <li key={c} className="rounded-full bg-paper-shade px-3 py-1 font-mono text-xs uppercase tracking-wider text-burgundy">
                  {chapterById(c)?.title}
                </li>
              ))}
            </ul>
            <a className="btn btn-ghost self-start" href={item.url} target="_blank" rel="noopener noreferrer">
              Open on {platformLabel(item.platform)} <ArrowIcon direction="up-right" />
            </a>
            {total > 1 && (
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-feathers/50 pt-4">
                <button type="button" className="chip text-burgundy" onClick={() => onStep(-1)}>
                  <ArrowIcon direction="left" /> Previous
                </button>
                <span className="font-mono text-xs text-blushed-earth" aria-live="polite">
                  {position} / {total}
                </span>
                <button type="button" className="chip text-burgundy" onClick={() => onStep(1)}>
                  Next <ArrowIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
