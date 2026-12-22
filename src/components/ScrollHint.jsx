// How the site works, told at the start of every visit (Michelle, 22 Dec 2026: people
// should know how to use it straight away).
//   ScrollHint  the pop-up: a small binder whose page turns as the mouse wheel turns.
//               Scrolling, its button or Escape put it away. "How it works" in the bottom
//               line brings it back.
//   NextTag     after that, a paper tag on the rail until the first page is turned.
//   PhoneHint   phones scroll like any page: a short note says what else moves.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { photoByName } from '../content/photos.js'
import { useFinePointer } from '../lib/prefs.jsx'
import { did, remember } from '../lib/visit.js'
import { photoUrl } from './PhotoViewer.jsx'

function Mouse({ className = '' }) {
  return (
    <svg className={`mouse ${className}`} viewBox="0 0 24 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2" y="2" width="20" height="32" rx="10" />
      <line className="mouse-wheel" x1="12" y1="9" x2="12" y2="14" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function DemoPage({ photo, side = 'left', className }) {
  const p = photoByName(photo)
  return (
    <span className={`demo-page is-${side} ${className}`}>
      <img src={photoUrl(p, true)} alt="" style={{ objectPosition: p.focus }} />
      <span>
        <i />
        <i />
        <i />
      </span>
    </span>
  )
}

// The binder in small: the lower page goes over the rings and comes back
function Demo({ mouse }) {
  return (
    <div className="demo" aria-hidden="true">
      <div className="demo-book">
        <DemoPage photo="diner" className="demo-upper" />
        <DemoPage photo="camera" side="right" className="demo-lower" />
        <div className="demo-sheet">
          <DemoPage photo="magenta" side="right" className="demo-front" />
          <DemoPage photo="church" className="demo-back" />
        </div>
        <div className="demo-rings">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      {mouse ? <Mouse className="demo-mouse" /> : <span className="demo-finger" />}
    </div>
  )
}

export function ScrollHint({ open, covered, onClose }) {
  const mouse = useFinePointer()
  const box = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => box.current?.focus({ preventScroll: true }), 60)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="scroll-hint"
          className="fixed inset-0 z-[70] grid place-items-center bg-velvet-night/45 p-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={box}
            role="dialog"
            aria-modal="false"
            aria-labelledby="scroll-hint-title"
            aria-describedby="scroll-hint-text"
            tabIndex={-1}
            className="scroll-hint"
            initial={{ y: 34, rotate: -1.4, scale: 0.96 }}
            animate={{ y: 0, rotate: 0, scale: 1 }}
            exit={{ y: 14, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <Demo mouse={mouse} />
            <div className="scroll-hint-copy">
              <h2 id="scroll-hint-title">{mouse ? 'Scroll to turn the page' : 'Swipe up to turn the page'}</h2>
              <p id="scroll-hint-text">
                {mouse ? 'Scroll down for the next page, up to go back.' : 'Swipe up for the next page, down to go back.'} The menu at the top takes you
                straight to any page.
              </p>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                {covered ? 'Open the diary' : 'Got it'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function NextTag({ show, onPress }) {
  const mouse = useFinePointer()
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="next-tag"
          initial={{ opacity: 0, y: -10, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 210, damping: 13, delay: 0.5 }}
        >
          <button type="button" onClick={onPress}>
            {mouse && <Mouse />}
            {mouse ? 'Scroll to turn' : 'Swipe up to turn'}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function PhoneHint() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (did('guide')) return undefined
    const t = setTimeout(() => setShow(true), 900)
    const from = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - from) < 260) return
      remember('guide')
      setShow(false)
      clearTimeout(t)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  const close = () => {
    remember('guide')
    setShow(false)
  }
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          className="phone-hint"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        >
          <p>
            <b>Scroll down to read the diary.</b> Swipe the photos sideways, tap one to open it.
          </p>
          <button type="button" onClick={close}>
            OK
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
