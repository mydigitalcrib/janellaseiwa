// The open binder (Michelle's reference, 9 Dec 2026: a ring-bound portfolio lying
// open, one page above the rings and one below, "exactly like this").
//
// Each page of the site is a run of binder pages, shown two at a time (a spread).
// Scrolling past the end of a spread (or swiping, the arrow / Page keys, the
// arrows under the book) lifts the lower page over the rings: its back becomes
// the new upper page and the next page appears below. Turning back brings the
// upper page down again. Dragging the corner of a page turns it by hand.
//
// Physically every sheet holds two pages: the lower page of one spread on its
// front and the upper page of the next spread on its back.
//   sheet 0: back = page 0 (its front is only used while a page change turns)
//   sheet j: front = page 2j-1, back = page 2j
// Spread s shows the back of sheet s (above the rings) and the front of sheet s+1.
//
// Phones: the pages sit one under the other and the site scrolls normally.
// Pages never scroll inside: a page that is too long shrinks its text to fit
// (useFitPage), and on short screens the pages get wider (Layout.jsx).
import { Children, isValidElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useIsPresent, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'
import { bendSheet } from '../lib/bend.js'
import { nextRoute, prevRoute, routeIndex, sequence, useBookApi, usePageSize, useTurn } from '../lib/book.jsx'
import { useStacked } from '../lib/prefs.jsx'
import { PageShown } from '../lib/shown.jsx'
import { useRouter } from '../lib/router.jsx'
import { EndPage } from './Editorial.jsx'
import { BackCover, InsideBackCover } from './Footer.jsx'

export const FLIP_SECONDS = 1.05
export const FLIP_EASE = [0.62, 0.02, 0.24, 1]
const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i)

/* ------------------------------------------------------------------ */
/* Rings and holes                                                     */
/* ------------------------------------------------------------------ */
export const RING_X = ['17%', '37%', '63%', '83%']
const HOLE_X = ['7%', '17%', '27%', '37%', '50%', '63%', '73%', '83%', '93%']

// (scripts/render-materials.py renders them, with their shadows)
export function Rings({ className = '' }) {
  return (
    <div className={`rings ${className}`} aria-hidden="true">
      {RING_X.map((x) => (
        <span key={x} className="chrome-ring" style={{ left: x }} />
      ))}
    </div>
  )
}

// edge "bottom": the punched holes along the foot of an upper page;
// edge "top": the slots along the head of the plastic sleeve on a lower page.
export function Holes({ edge }) {
  return (
    <div className={`holes holes-${edge}`} aria-hidden="true">
      {HOLE_X.map((x) => (
        <span key={x} className={RING_X.includes(x) ? 'is-ring' : ''} style={{ left: x }} />
      ))}
    </div>
  )
}

// Every page fits its half of the binder, with no scrolling inside it (Michelle,
// 9 Dec 2026). Everything in a page is sized in em, so when a page is taller than
// its half, its text size steps down until it fits (never below FIT_MIN px).
const FIT_MIN = 8.5
function useFitPage(ref, enabled) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !enabled) return undefined
    let frame = 0
    const fits = () => el.scrollHeight <= el.clientHeight // even 1px over shows a scroll bar
    const fit = () => {
      frame = 0
      el.style.fontSize = ''
      el.style.overflow = 'hidden' // no scroll bar while fonts load or the page settles
      if (!el.clientHeight || fits()) return
      let hi = parseFloat(getComputedStyle(el).fontSize)
      let lo = FIT_MIN
      el.style.fontSize = `${lo}px`
      if (!fits()) {
        el.style.overflow = '' // still too long at the smallest size: the page scrolls
        return
      }
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2
        el.style.fontSize = `${mid}px`
        if (fits()) lo = mid
        else hi = mid
      }
      // line breaks don't change smoothly with size: check the rounded size, step down
      let size = Math.floor(lo * 10) / 10
      el.style.fontSize = `${size}px`
      while (!fits() && size > FIT_MIN) {
        size = Math.max(FIT_MIN, size - 0.2)
        el.style.fontSize = `${size}px`
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit)
    }
    fit()
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    for (const child of el.children) ro.observe(child)
    document.fonts?.ready.then(schedule)
    document.fonts?.addEventListener('loadingdone', fit)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener('loadingdone', fit)
      cancelAnimationFrame(frame)
    }
  })
}

// One binder page. "upper" pages have their holes at the foot, "lower" pages sit in
// a clear sleeve with slots at the head.
function Paper({ side, shown, scrollRef, overlayRef, children, isStatic = false }) {
  const own = useRef(null)
  const setRef = useCallback(
    (el) => {
      own.current = el
      if (typeof scrollRef === 'function') scrollRef(el)
      else if (scrollRef) scrollRef.current = el
    },
    [scrollRef],
  )
  useFitPage(own, !isStatic)
  return (
    <div className={`paper paper-${side} ${isStatic ? 'is-static' : ''}`} data-shown={shown || undefined}>
      <div ref={setRef} tabIndex={-1} className="page-scroll">
        <PageShown.Provider value={isStatic ? 'scroll' : Boolean(shown)}>{children}</PageShown.Provider>
      </div>
      <Holes edge={side === 'upper' ? 'bottom' : 'top'} />
      {side === 'lower' && <span className="sleeve" aria-hidden="true" />}
      {overlayRef && <div ref={overlayRef} className="paper-snapshot" aria-hidden="true" />}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* One sheet: a lower page on the front, an upper page on the back     */
/* ------------------------------------------------------------------ */
function FlipSheet({ j, gap, front, back, flipped, instant, entry, visible, z, frontShown, backShown, registerPage, angles }) {
  const rotateX = useMotionValue(flipped ? 180 : 0)
  // the corners (below) turn this sheet by hand
  useLayoutEffect(() => {
    angles.current[j] = rotateX
  }, [angles, j, rotateX])
  // while it is off the page, the sheet is drawn as paper that bends (lib/bend.js)
  const sheetRef = useRef(null)
  const bendHost = useRef(null)
  const bend = useRef({ sheet: null, waiting: false })
  const leaving = useRef(null)
  leaving.current = entry?.face ?? null
  const flat = () => {
    bend.current.sheet?.remove()
    bend.current.sheet = null
    sheetRef.current?.removeAttribute('data-bending')
  }
  useMotionValueEvent(rotateX, 'change', (v) => {
    const b = bend.current
    if (v < 0.1 || v > 179.9) return flat()
    if (b.sheet) return b.sheet.set(v)
    if (b.waiting) return undefined
    b.waiting = true
    // once React has finished this change, and before it is painted
    queueMicrotask(() => {
      b.waiting = false
      const now = rotateX.get()
      const papers = sheetRef.current?.querySelectorAll(':scope > .page-face > .paper')
      if (!papers?.length || now < 0.1 || now > 179.9) return
      const from = leaving.current ?? (now < 90 ? 'front' : 'back')
      b.sheet = bendSheet({
        host: bendHost.current,
        front: papers[0],
        back: papers[1],
        height: sheetRef.current.offsetHeight,
        gap,
        arriving: from === 'front' ? 'back' : 'front',
      })
      sheetRef.current.dataset.bending = 'true'
      b.sheet.set(now)
    })
    return undefined
  })
  useEffect(() => () => bend.current.sheet?.remove(), [])
  const frontOverlay = useRef(null)
  const backOverlay = useRef(null)
  const entryFrom = entry ? entry.angle : null

  useLayoutEffect(() => {
    const target = flipped ? 180 : 0
    if (entryFrom != null && !instant) rotateX.set(entryFrom)
    if (rotateX.get() === target) return undefined
    if (instant) {
      rotateX.set(target)
      return undefined
    }
    // a sheet that is already in the air goes on from there, without starting again
    const rest = Math.abs(target - rotateX.get()) / 180
    const inAir = rest < 0.985
    const controls = animate(rotateX, target, inAir ? { duration: FLIP_SECONDS * (0.35 + 0.55 * rest), ease: [0.25, 0.45, 0.25, 1] } : { duration: FLIP_SECONDS, ease: FLIP_EASE })
    return () => controls.stop()
  }, [flipped, instant, entryFrom, rotateX])

  // while a page change turns this sheet, the face that is not part of the new page
  // shows a copy of the page that is leaving
  useLayoutEffect(() => {
    const host = entry?.snapshot ? (entry.face === 'front' ? frontOverlay.current : backOverlay.current) : null
    if (!host) return undefined
    const copy = entry.snapshot.node.cloneNode(true)
    host.replaceChildren(copy)
    const scroller = copy.querySelector('.page-scroll')
    if (scroller) scroller.scrollTop = entry.snapshot.scrollTop
    return () => host.replaceChildren()
  }, [entry])

  const frontRef = useCallback((el) => registerPage(2 * j - 1, el), [j, registerPage])
  const backRef = useCallback((el) => registerPage(2 * j, el), [j, registerPage])

  return (
    <>
    <motion.div
      ref={sheetRef}
      className="flip-sheet"
      style={{
        rotateX,
        transformPerspective: 2400,
        zIndex: z,
        visibility: visible ? 'visible' : 'hidden',
        transformOrigin: `50% ${-gap}px`,
        transformStyle: 'preserve-3d',
      }}
      data-sheet={j}
    >
      <div className="page-face" inert={!frontShown} aria-hidden={frontShown ? undefined : true}>
        <Paper side="lower" shown={frontShown ? 'bottom' : null} scrollRef={j > 0 ? frontRef : undefined} overlayRef={frontOverlay}>
          {front}
        </Paper>
      </div>
      <div className="page-face page-back" inert={!backShown} aria-hidden={backShown ? undefined : true}>
        <Paper side="upper" shown={backShown ? 'top' : null} scrollRef={backRef} overlayRef={backOverlay}>
          {back}
        </Paper>
      </div>
    </motion.div>
    <div ref={bendHost} className="bend" style={{ zIndex: z }} aria-hidden="true" />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* The open binder                                                     */
/* ------------------------------------------------------------------ */
// a few pixels of bottom padding past the end don't count as something to scroll to
const canScroll = (el, dir) => (dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 6 : el.scrollTop > 6)

// Can something under the pointer (inside the page) still scroll this way?
function innerCanScroll(target, page, dir) {
  for (let n = target; n && n !== page.parentElement; n = n.parentElement) {
    if (n === page) return canScroll(page, dir)
    if (n.scrollHeight > n.clientHeight + 6 && /(auto|scroll)/.test(getComputedStyle(n).overflowY) && canScroll(n, dir)) return true
  }
  return false
}

// how far a trackpad scrolls (px) before the page goes over by itself
const TURN_AT = 110

const dialogOpen = () => Boolean(document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]'))

// The page that is leaving stays underneath while the new one turns in; copy the
// half that the turning sheet covers at first.
function copyLeavingPage(root, dir) {
  const layer = root?.closest('[data-layer]')
  if (!layer?.parentElement) return null
  const others = [...layer.parentElement.querySelectorAll(':scope > [data-layer]')].filter((l) => l !== layer)
  const source = others.at(-1)?.querySelector(dir > 0 ? '[data-shown="bottom"]' : '[data-shown="top"]')
  if (!source) return null
  const node = source.cloneNode(true)
  node.removeAttribute('data-shown')
  node.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
  return { node, scrollTop: source.querySelector('.page-scroll')?.scrollTop || 0 }
}

// The free edge of a page and its folded corner: point at it and the page lifts, pull it
// over the rings to turn the page, press it to turn it without pulling.
function PageCorner({ side, onPeek, onLeave, onGrab }) {
  const props = {
    type: 'button',
    tabIndex: -1,
    'aria-hidden': true,
    'data-own-drag': '',
    'data-tip': side === 'lower' ? 'Pull up to turn the page' : 'Pull down to go back',
    onPointerEnter: (e) => e.pointerType === 'mouse' && onPeek(),
    onPointerLeave: onLeave,
    onPointerDown: onGrab,
  }
  return (
    <>
      <button {...props} className={`page-edge page-edge-${side}`} />
      <button {...props} className={`page-corner page-corner-${side}`} />
    </>
  )
}

function FlipBook({ pages, gap }) {
  const api = useBookApi()
  const turnIn = useTurn()
  const { route, pathname, hash, nonce, navigate } = useRouter()
  const isPresent = useIsPresent()
  const reduce = Boolean(useReducedMotion())
  const spreads = Math.max(1, Math.ceil(pages.length / 2))
  const pageEls = useRef([])
  const rootRef = useRef(null)
  const [spread, setSpread] = useState(() => {
    const e = api.entry.current
    return e && e.path === pathname && e.at === 'last' ? spreads - 1 : 0
  })
  // { from, to } while sheets turn; { entry: true, sheet, angle, face, snapshot } while a new page turns in
  const [turning, setTurning] = useState(null)
  const [instant, setInstant] = useState(true)
  const focusNext = useRef(false)
  // { from, to } while a corner lifts the page or a hand turns it
  const [held, setHeld] = useState(null)
  const angles = useRef([])
  const lift = useRef({ controls: null, dragging: false, follow: 0 })
  const hand = useRef({}) // follow, settle, release, stir: see below
  // the spread stays inside the book when the number of pages changes (filters)
  const at = Math.min(spread, spreads - 1)
  const live = useRef({})
  live.current = { spread: at, spreads, turning, route }

  const registerPage = useCallback((p, el) => {
    pageEls.current[p] = el
  }, [])

  const labelOf = (s) => {
    const page = pageEls.current[2 * s]
    const h = page?.querySelector('h1, h2')
    const named = page?.querySelector('[aria-label]')?.getAttribute('aria-label')
    return (h?.getAttribute('aria-label') || h?.textContent || named || `Spread ${s + 1}`).replace(/\s+/g, ' ').trim()
  }

  const go = useCallback(
    (to, { via = 'button', scrollTo, angle } = {}) => {
      const { spread: from, spreads: n, route: r } = live.current
      if (to !== from) api.onTurn.current?.()
      if (to < 0) {
        const p = prevRoute(r)
        if (p) {
          api.entry.current = { path: p.path, at: 'last', angle }
          navigate(p.path)
        } else api.closeCover.current?.()
        return
      }
      if (to >= n) {
        const nx = nextRoute(r)
        if (nx) {
          api.entry.current = { path: nx.path, at: 'first', angle }
          navigate(nx.path)
        }
        return
      }
      const shown = [pageEls.current[2 * to], pageEls.current[2 * to + 1]].filter(Boolean)
      if (scrollTo) {
        shown.forEach((el) => {
          el.scrollTop = 0
        })
        const el = pageEls.current[scrollTo.page]
        if (el) el.scrollTop = scrollTo.top
      } else if (to < from && via === 'gesture') {
        shown.forEach((el) => {
          el.scrollTop = el.scrollHeight
        })
      } else if (to !== from) {
        shown.forEach((el) => {
          el.scrollTop = 0
        })
      }
      if (to === from) return
      const active = document.activeElement
      focusNext.current = Boolean(active && active !== document.body && rootRef.current?.contains(active))
      setTurning({ from, to })
      setSpread(to)
      api.setAnnouncement(`Spread ${to + 1} of ${n}: ${labelOf(to)}`)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [api, navigate],
  )

  // a turning sheet stays visible until it has landed
  useEffect(() => {
    if (!turning) return undefined
    const t = setTimeout(() => setTurning(null), reduce ? 0 : FLIP_SECONDS * 1000 + 60)
    return () => clearTimeout(t)
  }, [turning, reduce])

  // focus moves with the pages when it was on a page that turned away
  useEffect(() => {
    if (!focusNext.current) return
    focusNext.current = false
    pageEls.current[2 * at]?.focus({ preventScroll: true })
  }, [at])

  // tell the counter under the book where we are
  useEffect(() => {
    if (!isPresent) return
    api.controls.current = {
      next: () => go(live.current.spread + 1),
      prev: () => go(live.current.spread - 1),
      go: (i) => go(i),
      stir: () => hand.current.stir(),
    }
    api.setStatus({
      index: at,
      count: spreads,
      label: labelOf(at),
      hasPrev: at > 0 || Boolean(prevRoute(route)) || Boolean(api.closeCover.current && routeIndex(route) === 0),
      hasNext: at < spreads - 1 || Boolean(nextRoute(route)),
      // turning past the last page of a section opens the next section
      next: at < spreads - 1 ? '' : (nextRoute(route)?.nav ?? ''),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent, at, spreads, route, go, api])

  // Opening: links to #anchors open the spread that holds them, and a page that
  // arrives from another page turns in. Before the first paint, so nothing flashes.
  const handled = useRef(null)
  const firstRun = useRef(true)
  useLayoutEffect(() => {
    // once per address (React's development mode runs effects twice)
    if (handled.current === `${hash}|${nonce}`) return
    handled.current = `${hash}|${nonce}`
    const isFirst = firstRun.current
    firstRun.current = false
    const turnedTo = api.entry.current?.path === pathname ? api.entry.current.angle : undefined
    api.entry.current = null

    let target = null
    let scrollTo = null
    let anchor = null
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const p = pageEls.current.findIndex((el) => el?.querySelector(`#${CSS.escape(id)}`))
      if (p >= 0) {
        const page = pageEls.current[p]
        anchor = page.querySelector(`#${CSS.escape(id)}`)
        let top = 0
        let n = anchor
        while (n && n !== page) {
          top += n.offsetTop
          n = n.offsetParent
        }
        target = Math.floor(p / 2)
        scrollTo = { page: p, top: n === page && top > 60 ? top - 12 : 0 }
      }
    }

    if (isFirst) {
      const t = target ?? live.current.spread
      if (scrollTo) pageEls.current[scrollTo.page].scrollTop = scrollTo.top
      if (target != null) setSpread(target)
      if (turnIn.animate && !reduce) {
        const dir = turnIn.dir
        setTurning({
          entry: true,
          sheet: dir > 0 ? t : t + 1,
          angle: turnedTo ?? (dir > 0 ? 0 : 180), // a page let go half-way goes on from there
          face: dir > 0 ? 'front' : 'back',
          snapshot: copyLeavingPage(rootRef.current, dir),
        })
      }
      requestAnimationFrame(() => setInstant(false))
    } else if (target != null) {
      go(target, { scrollTo })
    } else if (!hash) {
      go(0) // the menu, back to the first page of the section you are in
    }
    if (anchor && !isFirst) {
      anchor.setAttribute('tabindex', '-1')
      setTimeout(() => anchor.focus({ preventScroll: true }), 30)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, nonce])

  // scroll, swipe and keys
  useEffect(() => {
    if (!isPresent) return undefined
    const top = () => pageEls.current[2 * live.current.spread]
    const bottom = () => pageEls.current[2 * live.current.spread + 1]
    const under = (target) => [top(), bottom()].find((el) => el && el.contains(target)) || null
    // what still has to scroll in this direction after the page under the pointer
    const after = (page, dir) => {
      const t = top()
      const b = bottom()
      if (dir > 0) return page === t ? [b] : page === b ? [] : [t, b]
      return page === b ? [t] : page === t ? [] : [b, t]
    }
    const g = { acc: 0, last: 0, done: false, scrolled: false, idle: 0 }

    const onWheel = (e) => {
      if (e.ctrlKey || dialogOpen()) return
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY
      if (Math.abs(e.deltaX) > Math.abs(dy) || dy === 0) return
      const now = performance.now()
      // a pause means a new gesture
      if (now - g.last > 240) Object.assign(g, { acc: 0, done: false, scrolled: false })
      g.last = now
      if (live.current.turning) {
        // the rest of this gesture (a trackpad's glide) must not turn another page
        g.done = true
        e.preventDefault()
        return
      }
      if (g.done) {
        e.preventDefault()
        return
      }
      const dir = dy > 0 ? 1 : -1
      const page = under(e.target)
      if (page && innerCanScroll(e.target, page, dir)) {
        g.scrolled = true
        return
      }
      e.preventDefault()
      const next = after(page, dir).find((el) => el && canScroll(el, dir))
      if (next) {
        next.scrollTop += dy
        g.scrolled = true
        return
      }
      // reached the end during this gesture: wait for a fresh one
      if (g.scrolled) return
      g.acc = Math.sign(g.acc) === -dir ? dy : g.acc + dy
      clearTimeout(g.idle)
      // one click of a mouse wheel is a page; a trackpad moves the page along with the fingers
      const click = e.deltaMode !== 0 || (Math.abs(dy) >= 40 && Math.abs(e.wheelDeltaY || 0) % 120 === 0)
      if (click || Math.abs(g.acc) >= (reduce ? 40 : TURN_AT)) {
        g.done = true
        hand.current.release(dir)
        return
      }
      hand.current.follow(dir, Math.abs(g.acc) / TURN_AT)
      g.idle = setTimeout(() => {
        g.acc = 0
        hand.current.settle()
      }, 220)
    }

    let t0 = null
    const onTouchStart = (e) => {
      if (dialogOpen() || e.touches.length !== 1) {
        t0 = null
        return
      }
      const t = e.touches[0]
      // loose prints and page corners follow the finger themselves
      if (e.target.closest?.('[data-own-drag]')) {
        t0 = null
        return
      }
      const page = under(e.target)
      t0 = {
        x: t.clientX,
        y: t.clientY,
        page,
        target: e.target,
        down: page ? innerCanScroll(e.target, page, 1) : false,
        up: page ? innerCanScroll(e.target, page, -1) : false,
      }
    }
    // the page comes along with the finger
    const swipeOf = (t) => {
      const dx = t.clientX - t0.x
      const dy = t0.y - t.clientY
      const dir = dy > 0 ? 1 : -1
      const sideways = Math.abs(dy) < Math.abs(dx) * 1.4
      const reads = (dir > 0 ? t0.down : t0.up) || (t0.page && innerCanScroll(t0.target, t0.page, dir))
      return { dir, far: Math.abs(dy), ok: !sideways && !reads }
    }
    const onTouchMove = (e) => {
      if (!t0 || live.current.turning || e.touches.length !== 1) return
      const s = swipeOf(e.touches[0])
      if (s.ok && s.far > 8) hand.current.follow(s.dir, Math.min(1.3, s.far / 130))
      else hand.current.settle()
    }
    const onTouchCancel = () => {
      t0 = null
      hand.current.settle()
    }
    const onTouchEnd = (e) => {
      if (!t0 || live.current.turning) return
      const t = e.changedTouches[0]
      // only when the page under the finger was already at its end, and still is
      const s = swipeOf(t)
      t0 = null
      if (s.ok && s.far >= 60) hand.current.release(s.dir)
      else hand.current.settle()
    }

    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || dialogOpen()) return
      const down = e.key === 'PageDown' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)
      const up = e.key === 'PageUp' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)
      if (!down && !up) return
      const tgt = e.target instanceof Element ? e.target : document.body
      if (tgt.closest('input, textarea, select, [contenteditable="true"], [role="tablist"], [role="radiogroup"], [role="slider"], [data-own-keys]')) return
      if (e.key === ' ' && tgt.closest('a, button, summary, [role="button"], [role="switch"]')) return
      e.preventDefault()
      if (live.current.turning) return
      const dir = down ? 1 : -1
      const chain = dir > 0 ? [top(), bottom()] : [bottom(), top()]
      const el = chain.find((x) => x && canScroll(x, dir))
      if (el) {
        const amount = e.key.startsWith('Arrow') ? 90 : el.clientHeight * 0.85
        el.scrollBy({ top: dir * amount, behavior: reduce ? 'auto' : 'smooth' })
      } else if (!e.repeat) {
        go(live.current.spread + dir, { via: 'gesture' })
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    window.addEventListener('touchcancel', onTouchCancel, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchCancel)
      clearTimeout(g.idle)
      window.removeEventListener('keydown', onKey)
    }
  }, [isPresent, go, reduce])

  // Turning a page by its corner (dir 1: the lower page goes up; -1: the upper one comes down)
  const flat = (dir) => (dir > 0 ? 0 : 180)
  const sheetFor = (dir) => angles.current[live.current.spread + (dir > 0 ? 1 : 0)]
  const canTurn = (dir) =>
    dir > 0 ? live.current.spread < live.current.spreads - 1 || Boolean(nextRoute(route)) : live.current.spread > 0 || Boolean(prevRoute(route))
  const moveSheet = (dir, to, done) => {
    lift.current.controls?.stop()
    lift.current.controls = animate(sheetFor(dir), to, { type: 'spring', stiffness: 210, damping: 24, onComplete: done })
  }
  // The page follows a scroll or a finger before it turns: k goes from 0 (flat) to 1 (enough
  // to turn it). Let go before that, and it falls back.
  const follow = (dir, k) => {
    if (reduce || live.current.turning || lift.current.dragging || !canTurn(dir)) return
    if (lift.current.follow !== dir) {
      lift.current.follow = dir
      setHeld({ from: at, to: at + dir })
    }
    const lifted = 66 * Math.sin((Math.min(k, 1.3) * Math.PI) / 2.6)
    moveSheet(dir, dir > 0 ? lifted : 180 - lifted)
  }
  const settle = () => {
    const dir = lift.current.follow
    if (!dir) return
    lift.current.follow = 0
    if (!live.current.turning) moveSheet(dir, flat(dir), () => setHeld(null))
  }
  // turn the page from wherever it is in the air
  const release = (dir) => {
    lift.current.controls?.stop()
    lift.current.follow = 0
    const sheet = sheetFor(dir)
    const now = sheet?.get() ?? flat(dir)
    const inAir = Math.abs(now - flat(dir)) > 1
    const to = live.current.spread + dir
    const inside = to >= 0 && to < live.current.spreads
    go(to, { via: 'gesture', angle: inAir ? now : undefined })
    if (inside || !inAir) setHeld(null)
    // the next page's own sheet takes over at this angle: put this one back under it
    else setTimeout(() => (sheet.set(flat(dir)), setHeld(null)), 80)
  }
  // the lower page stirs, to show that it can be turned
  const stir = () => {
    if (held || live.current.turning || document.hidden) return
    follow(1, 0.24)
    setTimeout(() => lift.current.follow === 1 && settle(), 520)
  }
  hand.current = { follow, settle, release, stir }
  const peek = (dir) => {
    if (live.current.turning || lift.current.dragging || !canTurn(dir)) return
    setHeld({ from: at, to: at + dir })
    moveSheet(dir, dir > 0 ? 9 : 171)
  }
  const unpeek = (dir) => {
    if (lift.current.dragging || live.current.turning || !held) return
    moveSheet(dir, flat(dir), () => setHeld(null))
  }
  const grab = (dir) => (e) => {
    if (e.button || live.current.turning || !canTurn(dir)) return
    e.preventDefault()
    lift.current.controls?.stop()
    lift.current.dragging = true
    setHeld({ from: at, to: at + dir })
    const el = e.currentTarget
    const angle = sheetFor(dir)
    const box = rootRef.current.getBoundingClientRect()
    const hinge = box.top - gap
    const reach = box.height + gap
    const startY = e.clientY
    let last = { y: e.clientY, t: e.timeStamp, v: 0 }
    let moved = false
    el.setPointerCapture(e.pointerId)
    el.dataset.held = 'true'
    const onMove = (m) => {
      if (!moved && Math.abs(m.clientY - startY) < 5) return
      moved = true
      const dt = m.timeStamp - last.t
      if (dt > 0) last = { y: m.clientY, t: m.timeStamp, v: (m.clientY - last.y) / dt }
      const k = Math.max(-1, Math.min(1, (m.clientY - hinge) / reach))
      angle.set((Math.acos(k) * 180) / Math.PI)
    }
    const onUp = (u) => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      delete el.dataset.held
      lift.current.dragging = false
      const now = angle.get()
      const flung = u.timeStamp - last.t < 80 && (dir > 0 ? last.v < -0.5 : last.v > 0.5)
      const over = u.type === 'pointerup' && (!moved || flung || (dir > 0 ? now > 62 : now < 118))
      if (!over) {
        moveSheet(dir, flat(dir), () => setHeld(null))
        return
      }
      release(dir)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
  }

  // which sheets are drawn, and which one is on top
  const sheets = spreads + 1
  let shown
  let moving = []
  const span = turning ? (turning.entry ? null : turning) : held
  if (span) {
    const lo = Math.min(span.from, span.to)
    const hi = Math.max(span.from, span.to)
    shown = range(lo, hi + 1)
    moving = range(lo + 1, hi)
  } else {
    shown = [at, at + 1]
    if (turning?.entry) moving = [turning.sheet]
  }
  const zOf = (j) => (moving.includes(j) ? 60 + j : j <= at ? 10 + j : 10 + sheets - j)

  return (
    <div ref={rootRef} className="flipbook" inert={!isPresent}>
      {range(0, sheets - 1).map((j) => {
        const entry = turning?.entry && turning.sheet === j ? turning : null
        return (
          <FlipSheet
            key={j}
            j={j}
            gap={gap}
            front={j === 0 ? null : (pages[2 * j - 1] ?? null)}
            back={pages[2 * j] ?? null}
            flipped={j <= at}
            instant={(instant || reduce) && !entry}
            entry={entry}
            visible={shown.includes(j)}
            z={zOf(j)}
            frontShown={j === at + 1}
            backShown={j === at}
            registerPage={registerPage}
            angles={angles}
          />
        )
      })}
      {!reduce && isPresent && (
        <>
          {(at < spreads - 1 || nextRoute(route)) && <PageCorner side="lower" onPeek={() => peek(1)} onLeave={() => unpeek(1)} onGrab={grab(1)} />}
          {(at > 0 || prevRoute(route)) && <PageCorner side="upper" onPeek={() => peek(-1)} onLeave={() => unpeek(-1)} onGrab={grab(-1)} />}
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Phones: the same pages, one under the other                        */
/* ------------------------------------------------------------------ */
function StackedBinder({ pages }) {
  const spreads = []
  for (let i = 0; i < pages.length; i += 2) spreads.push([pages[i], pages[i + 1]])
  return (
    <div className="stack-binder">
      {spreads.map(([upper, lower], i) => (
        <div key={upper.key ?? i} className="stack-spread">
          <Paper side="upper" isStatic>
            {upper}
          </Paper>
          {lower && (
            <>
              <div className="stack-rings">
                <Rings />
              </div>
              <Paper side="lower" isStatic>
                {lower}
              </Paper>
            </>
          )}
        </div>
      ))}
    </div>
  )
}

// Wrap a page's binder pages: <Binder><PageOne key="one" /><PageTwo key="two" />…</Binder>
export function Binder({ children }) {
  const calm = useStacked() // a phone: one long page
  const { route } = useRouter()
  const size = usePageSize()
  let pages = Children.toArray(children).filter(isValidElement)
  if (calm) return <StackedBinder pages={pages} />
  // the last page of the menu ends with the back cover, on a spread of its own
  if (routeIndex(route) === sequence.length - 1) {
    if (pages.length % 2) pages = [...pages, <EndPage key="end" />]
    pages = [...pages, <BackCover key="back-cover" />, <InsideBackCover key="inside-back-cover" />]
  }
  if (pages.length % 2) pages = [...pages, <EndPage key="end" />]
  return <FlipBook pages={pages} gap={size?.gap ?? 17} />
}
