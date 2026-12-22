// The photo viewer: a native <dialog>. A photo grows out of the frame it was pressed
// in, the arrows (or a swipe) go through the others, and it goes back when it closes.
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { photoByName, photoFile } from '../content/photos.js'
import { useCalm } from '../lib/prefs.jsx'
import { ArrowIcon } from './Decor.jsx'

const Ctx = createContext({ open: () => {} })
export const usePhotoViewer = () => useContext(Ctx)
export const photoUrl = (p, small) => `${import.meta.env.BASE_URL}${photoFile(p, small)}`

// The transform and crop that make the full photo look exactly like the frame it came from
function fromFrame(img, frame, photo) {
  const to = img.getBoundingClientRect()
  const from = frame.getBoundingClientRect()
  if (!to.width || !from.width) return null
  const scale = Math.max(from.width / to.width, from.height / to.height)
  const [fx, fy] = photo.focus.split(' ').map((v) => parseFloat(v) / 100)
  const left = from.left + (from.width - to.width * scale) * fx
  const top = from.top + (from.height - to.height * scale) * fy
  const cut = {
    t: (from.top - top) / scale,
    l: (from.left - left) / scale,
    b: (top + to.height * scale - from.bottom) / scale,
    r: (left + to.width * scale - from.right) / scale,
  }
  return {
    transform: `translate(${left - to.left}px, ${top - to.top}px) scale(${scale})`,
    clipPath: `inset(${cut.t}px ${cut.r}px ${cut.b}px ${cut.l}px)`,
  }
}
const FULL = { transform: 'translate(0px, 0px) scale(1)', clipPath: 'inset(0px 0px 0px 0px)' }

export function PhotoViewerProvider({ children }) {
  const [view, setView] = useState(null) // { names, index }
  const opener = useRef(null)
  const open = useCallback((name, names, el) => {
    const all = names?.length ? names : [name]
    opener.current = el || document.activeElement
    setView({ names: all, index: Math.max(0, all.indexOf(name)), first: name })
  }, [])
  const close = useCallback(() => {
    setView(null)
    const el = opener.current
    if (el && document.contains(el)) el.focus({ preventScroll: true })
  }, [])
  const value = useMemo(() => ({ open }), [open])
  return (
    <Ctx.Provider value={value}>
      {children}
      {view && <Viewer view={view} setView={setView} opener={opener} onClose={close} />}
    </Ctx.Provider>
  )
}

function Viewer({ view, setView, opener, onClose }) {
  const calm = useCalm()
  const dialog = useRef(null)
  const img = useRef(null)
  const closing = useRef(false)
  const { names, index, first } = view
  const photo = photoByName(names[index])
  const many = names.length > 1
  const step = (d) => setView((v) => ({ ...v, index: (v.index + d + names.length) % names.length }))

  useLayoutEffect(() => {
    const d = dialog.current
    if (!d.open) d.showModal()
    const at = !calm && opener.current && img.current ? fromFrame(img.current, opener.current, photo) : null
    if (at) img.current.animate([at, FULL], { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' })
    // only when the viewer opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // the neighbours load ahead, so the arrows never wait
  useEffect(() => {
    if (!many) return
    for (const d of [1, -1]) new Image().src = photoUrl(photoByName(names[(index + d + names.length) % names.length]))
  }, [index, many, names])

  const close = () => {
    if (closing.current) return
    closing.current = true
    const at = !calm && names[index] === first && opener.current && img.current ? fromFrame(img.current, opener.current, photo) : null
    dialog.current.dataset.closing = 'true'
    if (!at) {
      setTimeout(onClose, calm ? 0 : 180)
      return
    }
    img.current.animate([FULL, at], { duration: 320, easing: 'cubic-bezier(0.5, 0, 0.2, 1)', fill: 'forwards' }).onfinish = onClose
  }

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label="Photo viewer"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (!e.target.closest('img, button, p')) close()
      }}
      onKeyDown={(e) => {
        if (!many) return
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
    >
      <div className="viewer-stage">
        <motion.div
          key={photo.name}
          className="viewer-photo"
          initial={photo.name === first ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          drag={many ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) step(info.offset.x < 0 ? 1 : -1)
          }}
        >
          <img
            ref={img}
            src={photoUrl(photo)}
            width={photo.w}
            height={photo.h}
            alt={photo.alt}
            draggable="false"
            style={{ '--ratio': photo.w / photo.h, backgroundImage: `url(${photoUrl(photo, true)})` }}
          />
        </motion.div>
      </div>
      <div className="viewer-bar">
        <p className="viewer-caption" aria-live="polite">
          {photo.caption}
        </p>
        {many && (
          <div className="viewer-steps">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
              <ArrowIcon direction="left" />
            </button>
            <p>
              {index + 1} / {names.length}
            </p>
            <button type="button" onClick={() => step(1)} aria-label="Next photo">
              <ArrowIcon />
            </button>
          </div>
        )}
        <button type="button" className="viewer-close" onClick={close}>
          Close
        </button>
      </div>
    </dialog>
  )
}
