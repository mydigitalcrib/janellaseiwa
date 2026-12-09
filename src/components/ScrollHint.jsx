// A pop-up for first-time visitors (Michelle, 9 Dec 2026): the site is a binder and
// you scroll to turn its pages. Shown once per browser (remembered in localStorage),
// only in the binder: phones and Calm mode scroll like a normal page.
// It closes on the first page turn, with its button, with Escape, or when a visitor
// scrolls or swipes over it (a scroll down also turns the page).
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useBookApi, useBookStatus } from '../lib/book.jsx'
import { useRouter } from '../lib/router.jsx'

const KEY = 'jd-scroll-hint'
const seen = () => {
  try {
    return window.localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function ScrollHint() {
  const [open, setOpen] = useState(false)
  const status = useBookStatus()
  const api = useBookApi()
  const { pathname } = useRouter()
  const start = useRef({ index: status.index, pathname })

  const close = useCallback(() => {
    setOpen(false)
    try {
      window.localStorage.setItem(KEY, '1')
    } catch {
      /* private browsing: it may show again next time */
    }
  }, [])

  useEffect(() => {
    if (seen()) return undefined
    const t = setTimeout(() => !seen() && setOpen(true), 900)
    return () => clearTimeout(t)
  }, [])

  // a page turn, or a new page from the menu, means they've found their way
  useEffect(() => {
    if (status.index !== start.current.index || pathname !== start.current.pathname) {
      if (!seen()) close()
    }
  }, [status.index, pathname, close])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  const onWheel = (e) => {
    close()
    if (e.deltaY > 0) api.controls.current?.next()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="scroll-hint"
          className="pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-velvet-night/35 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-labelledby="scroll-hint-title"
            aria-describedby="scroll-hint-text"
            className="scroll-hint pointer-events-auto"
            initial={{ y: 18, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onWheel={onWheel}
            onTouchMove={close}
          >
            <span className="scroll-hint-mouse" aria-hidden="true">
              <span />
            </span>
            <p className="scroll-hint-kicker">How to explore</p>
            <h2 id="scroll-hint-title" className="scroll-hint-title">
              Scroll to turn <em>the pages</em>
            </h2>
            <p id="scroll-hint-text" className="scroll-hint-text">
              Janella’s site is a diary. Scroll down, swipe up or press ↓ to turn each page; the menu at the top jumps
              straight to a chapter.
            </p>
            <p className="scroll-hint-note">Prefer one long page? Switch on Calm, top right.</p>
            <button type="button" className="btn btn-primary mt-1" onClick={close}>
              Start exploring
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
