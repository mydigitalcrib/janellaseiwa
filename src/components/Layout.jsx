// The desk and the binder (Michelle's reference, 9 Dec 2026). With motion on, the
// whole window is the desk: a flat plum backdrop, the thin menu line at the top, the
// binder lying open in the middle (a page above the rings, a page below, both
// held by four silver rings) and the page counter at the bottom. On phones the
// pages stack and the window scrolls normally.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { BookProvider, routeIndex, sequence, useBookApi, useBookStatus, usePageSize } from '../lib/book.jsx'
import { useCalm, useStacked } from '../lib/prefs.jsx'
import { useRouteEffects, useRouter } from '../lib/router.jsx'
import { FLIP_EASE, FLIP_SECONDS, Rings } from './Binder.jsx'
import { CoverLid, coverStartsClosed } from './CoverLid.jsx'
import { ArrowIcon } from './Decor.jsx'
import { BackCover, InsideBackCover } from './Footer.jsx'
import { Header } from './Header.jsx'
import { did, remember } from '../lib/visit.js'
import { PointerTip } from './PointerTip.jsx'
import { NextTag, PhoneHint, ScrollHint } from './ScrollHint.jsx'

// The bottom line: where you are, a dot for every page of the section, back and next
function PageLine({ onHelp }) {
  const s = useBookStatus()
  const api = useBookApi()
  const { route } = useRouter()
  return (
    <div className="page-line">
      <p className="page-where">
        {route?.nav && route.key !== 'home' && <span>{route.nav}</span>}
        <span>{s.label}</span>
      </p>
      <div className="page-turns">
        <button type="button" onClick={() => api.controls.current.prev()} disabled={!s.hasPrev}>
          <ArrowIcon direction="up" className="size-3" /> Back
        </button>
        {s.count > 1 && (
          <ol aria-label={`Pages in ${route?.nav ?? 'this section'}`}>
            {Array.from({ length: s.count }, (_, i) => (
              <li key={i}>
                <button
                  type="button"
                  className="page-dot"
                  aria-label={`Page ${i + 1} of ${s.count}`}
                  aria-current={i === s.index ? 'true' : undefined}
                  onClick={() => api.controls.current.go(i)}
                />
              </li>
            ))}
          </ol>
        )}
        <button type="button" onClick={() => api.controls.current.next()} disabled={!s.hasNext}>
          {s.next ? `Next: ${s.next}` : 'Next page'} <ArrowIcon direction="down" className="size-3" />
        </button>
      </div>
      <p className="page-help">
        <button type="button" onClick={onHelp}>
          How it works
        </button>
      </p>
    </div>
  )
}

// One page of the open binder: as tall as half the desk allows, and about 2.3 times
// as wide as it is tall, so the binder keeps its shape. Pages are made for about
// PAGE_AREA px² (845 × 370); on short screens (a laptop with browser bars and the
// taskbar) a 2.3:1 page is far too small, so the page gets wider instead, up to
// the width of the desk, and nothing has to scroll inside it.
const PAGE_AREA = 260000
function useBinderSize(mainRef) {
  const api = useBookApi()
  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return undefined
    let last = ''
    const measure = () => {
      const W = main.clientWidth
      const H = main.clientHeight
      const phone = W < 640
      const gap = phone ? 13 : 17
      const room = phone || H < 560 ? 8 : 16
      const h = Math.max(150, Math.floor((H - 2 * gap - 2 * room) / 2))
      const w = Math.max(Math.min(W - (phone ? 16 : 48), Math.round(Math.max(h * 2.3, PAGE_AREA / h))), Math.min(W - 16, 300))
      const strip = Math.round(Math.min(28, Math.max(15, h * 0.072)))
      const key = `${w}x${h}`
      if (key === last) return
      last = key
      main.style.setProperty('--pw', `${w}px`)
      main.style.setProperty('--ph', `${h}px`)
      main.style.setProperty('--gap', `${gap}px`)
      main.style.setProperty('--strip', `${strip}px`)
      api.setSize({ w, h, gap, strip, side: Math.floor((W - w) / 2) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(main)
    return () => {
      ro.disconnect()
      api.setSize(null)
    }
  }, [mainRef, api])
}

// The dividers between the sections: card tabs at the side of the pages. They turn over
// the rings with the pages. For the pointer only: the menu at the top has the same links.
const TAB_NAMES = { home: 'Home', about: 'About', watch: 'Watch', work: 'Work', beyond: 'Beyond' }
function Tabs() {
  const size = usePageSize()
  const calm = useCalm()
  const { route, navigate } = useRouter()
  const at = routeIndex(route)
  if (!size || size.side < 38 || at < 0) return null
  const tall = (size.h - 12) / sequence.length
  return (
    <div className="tabs" aria-hidden="true">
      {sequence.map((r, i) => (
        <motion.div
          key={r.key}
          className="tab"
          data-tab={r.key}
          data-open={i === at || undefined}
          style={{ height: size.gap + 6 + (i + 1) * tall, transformPerspective: 2400, transformOrigin: '50% 0%' }}
          initial={false}
          animate={{ rotateX: i <= at ? 180 : 0 }}
          transition={calm ? { duration: 0 } : { duration: FLIP_SECONDS, ease: FLIP_EASE }}
        >
          <button type="button" tabIndex={-1} style={{ height: tall - 3 }} onClick={() => navigate(r.path)}>
            <span className="tab-face">{TAB_NAMES[r.key]}</span>
            <span className="tab-face tab-back">{TAB_NAMES[r.key]}</span>
          </button>
        </motion.div>
      ))}
    </div>
  )
}

// Light from a window with a branch in front of it. It shifts a little with the pointer,
// and so does the shine on photos and plastic (--light).
function useRoomLight(deskRef) {
  const calm = useCalm()
  useEffect(() => {
    const desk = deskRef.current
    if (calm || !desk) return undefined
    let frame = 0
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const x = e.clientX / window.innerWidth
        const y = e.clientY / window.innerHeight
        desk.style.setProperty('--light', `${(x * 100).toFixed(1)}%`)
        desk.style.setProperty('--mx', (x - 0.5).toFixed(3))
        desk.style.setProperty('--my', (y - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [calm, deskRef])
}

export function RoomLight({ className = '' }) {
  return (
    <div className={`room-light ${className}`} aria-hidden="true">
      <span className="light-window" />
      <span className="light-leaves" />
    </div>
  )
}

function FlipLayout({ mainRef, children }) {
  useBinderSize(mainRef)
  const deskRef = useRef(null)
  useRoomLight(deskRef)
  const api = useBookApi()
  const calm = useCalm()
  const { pathname, hash, route } = useRouter()
  const status = useBookStatus()
  const [cover, setCover] = useState(() => (!calm && coverStartsClosed(pathname, hash) ? 'closed' : 'open'))
  // from the menu straight to another page: no cover in the way
  const covered = cover !== 'open' && pathname === '/' && !calm
  if (cover !== 'open' && !covered) setCover('open')
  api.closeCover.current = calm ? null : () => setCover('closing')

  // the pop-up comes up a moment after the visit starts, once the cover has been seen
  const [guide, setGuide] = useState('')
  const [told, setTold] = useState(() => did('guide'))
  useEffect(() => {
    if (told) return undefined
    const t = setTimeout(() => setGuide('open'), 1100)
    return () => clearTimeout(t)
  }, [told])
  const endGuide = useCallback(() => {
    remember('guide')
    setTold(true)
    setGuide('')
  }, [])
  // its button also opens the diary
  const closeGuide = useCallback(() => {
    endGuide()
    setCover((c) => (c === 'open' ? c : 'opening'))
  }, [endGuide])

  // turning a page (or using the menu) means they know how: the tag on the rail goes
  const [turned, setTurned] = useState(() => did('turned'))
  const place = `${pathname}#${status.index}`
  const start = useRef(null)
  const learned = useCallback(() => {
    remember('turned')
    setTurned(true)
    endGuide()
  }, [endGuide])
  api.onTurn.current = learned
  useEffect(() => {
    if (!status.label) return // the page is still loading
    start.current ??= place
    if (start.current !== place) learned()
  }, [place, status.label, learned])
  const invite = told && !turned && !covered && !guide
  useEffect(() => {
    if (!invite) return undefined
    const t = setInterval(() => api.controls.current.stir(), 5200)
    return () => clearInterval(t)
  }, [invite, api])

  // the pages behind you pile up above, the ones to come get fewer below
  const done = Math.max(0, routeIndex(route) + (status.index + 1) / status.count) / sequence.length
  return (
    <div ref={deskRef} className="desk fixed inset-0 flex flex-col overflow-clip">
      <div className="desk-backdrop" aria-hidden="true" />
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} data-covered={covered || undefined} style={{ '--done': done.toFixed(3) }} className="relative min-h-0 flex-1 outline-none">
        {/* the binder's board and the edges of the pages under the open ones */}
        <div className="binder-board" aria-hidden="true">
          <span className="edges edges-upper" />
          <span className="edges edges-lower" />
          <span className="rail" />
        </div>
        <Tabs />
        {children}
        <Rings className="rings-open" />
        <NextTag show={invite} onPress={() => api.controls.current.next()} />
        {covered && (
          <CoverLid
            key={cover === 'closing' ? 'closing' : 'first'}
            mainRef={mainRef}
            state={cover}
            wait={!told}
            onStart={endGuide}
            onOpen={() => setCover('open')}
          />
        )}
      </main>
      <RoomLight />
      <ScrollHint open={guide === 'open'} covered={covered} onClose={closeGuide} />
      <nav aria-label="Turn the page" className="relative shrink-0 text-silk-ivory">
        <PageLine onHelp={() => setGuide('open')} />
      </nav>
      <PointerTip />
    </div>
  )
}

function StackLayout({ mainRef, children }) {
  return (
    <>
      <div className="desk-backdrop is-fixed" aria-hidden="true" />
      <Header className="sticky top-0 bg-[var(--desk)]/95 backdrop-blur-md" />
      <main id="main" ref={mainRef} tabIndex={-1} className="relative outline-none">
        {children}
      </main>
      <div className="stack-binder relative pb-8">
        <div className="stack-spread">
          <div className="paper paper-upper is-static">
            <div className="page-scroll">
              <BackCover />
            </div>
          </div>
          <div className="stack-rings">
            <Rings />
          </div>
          <div className="paper paper-lower is-static">
            <div className="page-scroll">
              <InsideBackCover />
            </div>
          </div>
        </div>
      </div>
      <RoomLight className="is-fixed" />
      <PhoneHint />
    </>
  )
}

function Shell({ children }) {
  const mainRef = useRef(null)
  const calm = useStacked() // a phone: one long page
  const announcement = useRouteEffects(mainRef, { book: !calm })
  const { announcement: pageNote } = useBookStatus()

  useEffect(() => {
    document.documentElement.dataset.book = calm ? 'stack' : 'flip'
  }, [calm])

  const Frame = calm ? StackLayout : FlipLayout
  return (
    <>
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-3 z-[80] rounded-md bg-burgundy px-4 py-2 font-semibold text-silk-ivory"
      >
        Skip to content
      </a>
      <Frame mainRef={mainRef}>{children}</Frame>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {pageNote}
      </p>
    </>
  )
}

export function Layout({ children }) {
  return (
    <BookProvider>
      <Shell>{children}</Shell>
    </BookProvider>
  )
}
