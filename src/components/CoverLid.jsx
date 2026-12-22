// The front cover. The site starts as a closed diary: leather, stitched, the title in
// gold foil. It opens by itself after a moment, or straight away when a visitor
// lifts it, presses it, scrolls or uses the keys. Only on Home and once per visit;
// turning back past the first page closes it again. Never with reduced motion or on phones.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useMotionValueEvent } from 'motion/react'
import { still } from '../lib/bend.js'
import { usePageSize } from '../lib/book.jsx'
import { did, remember } from '../lib/visit.js'
import { photoByName } from '../content/photos.js'
import { photoUrl } from './PhotoViewer.jsx'

const WAIT = 2600 // ms closed before it opens by itself
const rad = Math.PI / 180

export function coverStartsClosed(pathname, hash) {
  if (pathname !== '/' || hash) return false
  return !did('opened')
}

// state: 'closed' (just arrived) | 'opening' (told to open) | 'closing' (a visitor turned
// back past the first page). `wait`: the pop-up is up, so it doesn't open by itself.
export function CoverLid({ mainRef, state, wait, onStart, onOpen }) {
  const size = usePageSize()
  const angle = useMotionValue(state === 'closing' ? 180 : 0)
  const lid = useRef(null)
  const inside = useRef(null)
  const run = useRef(null)
  const [busy, setBusy] = useState(false) // on its way open: nothing more to press
  const going = useRef(false) // the same, known at once: the pointer can land on the lid as it leaves
  const half = size ? size.h + size.gap : 0

  // everything that follows the lid: where the diary lies, the rings, the shadows
  const draw = (a) => {
    const main = mainRef.current
    if (!main || !lid.current) return
    const open = a / 180
    // closed, it turns a little towards the pointer, like something you hold
    const hold = (1 - open) ** 3
    main.style.transform = `translateY(${((-half / 2) * (1 - open) ** 1.15).toFixed(2)}px) perspective(1700px) rotateX(calc(var(--my, 0) * ${(-7 * hold).toFixed(2)}deg)) rotateY(calc(var(--mx, 0) * ${(8 * hold).toFixed(2)}deg))`
    main.style.setProperty('--rings', Math.min(1, Math.max(0, (a - 20) / 45)).toFixed(3))
    lid.current.style.setProperty('--turn', `${a}deg`)
    lid.current.style.setProperty('--front', (0.42 * Math.sin(Math.min(a, 90) * rad)).toFixed(3))
    lid.current.style.setProperty('--back', (0.36 * Math.sin(Math.min(180 - a, 90) * rad)).toFixed(3))
    lid.current.style.setProperty('--reach', `${Math.max(0, Math.cos(a * rad) * half).toFixed(1)}px`)
    lid.current.style.setProperty('--cast', Math.min(1, Math.max(0, (110 - a) / 60)).toFixed(3))
  }
  useMotionValueEvent(angle, 'change', draw)

  // the first page lies inside the lid; copied again as it opens, once the fonts are in
  const copyPage = () => {
    const page = mainRef.current?.querySelector('[data-sheet="0"] .page-back > .paper')
    if (!page || !inside.current) return
    const copy = still(page)
    copy.dataset.arriving = 'true'
    inside.current.replaceChildren(copy)
  }
  useLayoutEffect(() => {
    if (!half) return undefined
    copyPage()
    draw(angle.get())
    const main = mainRef.current
    return () => {
      main.style.transform = ''
      main.style.removeProperty('--rings')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [half])

  const open = () => {
    if (going.current) return
    going.current = true
    setBusy(true)
    remember('opened')
    onStart?.()
    if (angle.get() < 1) copyPage()
    run.current?.stop()
    run.current = animate(angle, 180, { duration: 1.5 * (1 - angle.get() / 260), ease: [0.6, 0.02, 0.2, 1], onComplete: onOpen })
  }
  const openNow = useRef(open)
  openNow.current = open

  useEffect(() => {
    if (!half) return undefined
    if (state === 'closing') {
      run.current = animate(angle, 0, { duration: 1.2, ease: [0.6, 0.02, 0.3, 1] })
      return () => run.current?.stop()
    }
    if (state === 'opening') {
      openNow.current()
      return undefined
    }
    if (wait) return undefined
    const t = setTimeout(() => openNow.current(), WAIT)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(half), state, wait])

  // scrolling and keys open the diary before they turn any page
  useEffect(() => {
    let quiet = state === 'closing' ? performance.now() + 1300 : 0 // the gesture that closed it
    const stop = (e) => {
      e.stopImmediatePropagation()
      if (e.cancelable) e.preventDefault()
    }
    const onWheel = (e) => {
      if (e.ctrlKey) return
      stop(e)
      if (performance.now() < quiet) return
      if (e.deltaY > 4) openNow.current()
    }
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return
      if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'Enter', 'Escape'].includes(e.key)) return
      // Enter and Space on the menu still belong to the menu
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a, button')) return
      stop(e)
      if (e.key !== 'ArrowUp' && e.key !== 'PageUp') openNow.current()
    }
    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    window.addEventListener('keydown', onKey, { capture: true })
    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      window.removeEventListener('keydown', onKey, { capture: true })
    }
  }, [state])

  // lift it by hand
  const grab = (e) => {
    if (e.button || going.current) return
    e.preventDefault()
    run.current?.stop()
    const el = e.currentTarget
    const y0 = e.clientY
    const top = lid.current.getBoundingClientRect().top
    const reach = Math.max(80, y0 - top)
    let moved = false
    el.setPointerCapture(e.pointerId)
    const onMove = (m) => {
      if (!moved && Math.abs(m.clientY - y0) < 5) return
      if (!moved) copyPage()
      moved = true
      angle.set(Math.acos(Math.max(-1, Math.min(1, (m.clientY - top) / reach))) / rad)
    }
    const onUp = () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      if (!moved || angle.get() > 34) openNow.current()
      else run.current = animate(angle, 0, { type: 'spring', stiffness: 170, damping: 22 })
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
  }

  // it lifts a little under the pointer
  const hover = (to) => {
    if (going.current || angle.get() > 12) return
    if (to) copyPage()
    run.current = animate(angle, to, { type: 'spring', stiffness: 200, damping: 20 })
  }

  const photo = photoByName('diner')
  return (
    <div ref={lid} className="lid" data-busy={busy || undefined}>
      <span className="lid-cast" aria-hidden="true" />
      <div className="lid-board">
        <button type="button" className="lid-face lid-front" aria-label="Open the diary" data-tip="Open the diary" onPointerEnter={() => hover(9)} onPointerLeave={() => hover(0)} onPointerDown={grab} onClick={(e) => !e.detail && open()}>
          <span className="lid-stitch" aria-hidden="true" />
          <span className="lid-title" aria-hidden="true">
            <b>
              Janella<i>/</i>
            </b>
            <em>Diaries</em>
          </span>
          <span className="lid-photo" aria-hidden="true">
            <img src={photoUrl(photo, true)} alt="" draggable="false" style={{ objectPosition: photo.focus }} />
          </span>
          <span className="lid-shade" />
        </button>
        <div className="lid-face lid-back" aria-hidden="true" inert>
          <div ref={inside} className="lid-page" />
          <span className="lid-shade" />
        </div>
      </div>
      <span className="lid-spine" aria-hidden="true" />
    </div>
  )
}
