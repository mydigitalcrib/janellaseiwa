// The desk and the binder (Michelle's reference, 9 Dec 2026). With motion on, the
// whole window is the desk: a dark red backdrop, the thin menu line at the top, the
// binder lying open in the middle (a page above the rings, a page below, both
// held by four silver rings) and the page counter at the bottom. In Calm mode the
// pages stack and the window scrolls normally.
import { useEffect, useLayoutEffect, useRef } from 'react'
import { site } from '../content/site.js'
import { BookProvider, useBookApi, useBookStatus } from '../lib/book.jsx'
import { useStacked } from '../lib/prefs.jsx'
import { useRouteEffects } from '../lib/router.jsx'
import { Rings } from './Binder.jsx'
import { ArrowIcon } from './Decor.jsx'
import { EasterEggs } from './EasterEggs.jsx'
import { BackCover, InsideBackCover } from './Footer.jsx'
import { Header } from './Header.jsx'
import { ScrollHint } from './ScrollHint.jsx'

const pad = (n) => String(n).padStart(2, '0')
const proposal = site.launch.status === 'proposal'

function PageCounter() {
  const s = useBookStatus()
  const api = useBookApi()
  return (
    <div className="flex min-w-0 items-center gap-1">
      <button
        type="button"
        onClick={() => api.controls.current.prev()}
        disabled={!s.hasPrev}
        aria-label="Previous pages"
        className="grid size-9 shrink-0 place-items-center rounded-full transition-colors hover:text-silk-ivory disabled:opacity-30"
      >
        <ArrowIcon direction="up" className="size-3.5" />
      </button>
      <p className="flex min-w-0 items-baseline gap-2 whitespace-nowrap">
        <span>
          <span className="text-silk-ivory">{pad(s.index + 1)}</span> / {pad(s.count)}
        </span>
        <span className="hidden max-w-[16rem] truncate normal-case tracking-[0.06em] text-nude-ember/80 sm:inline">· {s.label}</span>
      </p>
      <button
        type="button"
        onClick={() => api.controls.current.next()}
        disabled={!s.hasNext}
        aria-label="Next pages"
        className="grid size-9 shrink-0 place-items-center rounded-full transition-colors hover:text-silk-ivory disabled:opacity-30"
      >
        <ArrowIcon direction="down" className="size-3.5" />
      </button>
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
      api.setSize({ w, h, gap, strip })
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

function FlipLayout({ mainRef, children }) {
  useBinderSize(mainRef)
  return (
    <div className="desk fixed inset-0 flex flex-col overflow-clip">
      <div className="desk-backdrop" aria-hidden="true" />
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="relative min-h-0 flex-1 outline-none">
        {/* the binder's board and the edges of the pages under the open ones */}
        <div className="binder-board" aria-hidden="true">
          <span className="edges edges-upper" />
          <span className="edges edges-lower" />
        </div>
        {children}
        <Rings className="rings-open" />
      </main>
      <ScrollHint />
      <nav aria-label="Turn the page" className="relative shrink-0 text-nude-ember">
        <div className="mx-auto flex h-11 max-w-[1320px] items-center justify-center gap-4 px-3 font-mono text-[0.64rem] uppercase tracking-[0.18em] sm:px-5 md:justify-between [@media(max-height:640px)]:h-9">
          <p className="hidden w-64 whitespace-nowrap md:block">{proposal ? 'Proposal · not published' : `© 2026 ${site.name}`}</p>
          <PageCounter />
          <p className="hidden w-64 whitespace-nowrap text-right md:block">Scroll, swipe or ↓ to turn</p>
        </div>
      </nav>
    </div>
  )
}

function StackLayout({ mainRef, children }) {
  return (
    <>
      <div className="desk-backdrop is-fixed" aria-hidden="true" />
      {proposal && (
        <p className="relative bg-velvet-night px-4 py-1.5 text-center font-mono text-[0.64rem] uppercase tracking-[0.16em] text-nude-ember">
          Proposal preview · placeholders and draft copy inside · not published
        </p>
      )}
      <Header className="sticky top-0 bg-velvet-night/90 backdrop-blur-md" />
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
    </>
  )
}

function Shell({ children }) {
  const mainRef = useRef(null)
  const calm = useStacked() // Calm mode, or a phone: one long page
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
      <EasterEggs />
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
