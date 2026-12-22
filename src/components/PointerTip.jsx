// A small paper label that follows the mouse and says what a thing does before you press
// it: "Play", "See it bigger", "Pull to turn the page". Anything with data-tip="…" has one.
import { useEffect, useRef } from 'react'
import { useCalm, useFinePointer } from '../lib/prefs.jsx'

export function PointerTip() {
  const ref = useRef(null)
  const mouse = useFinePointer()
  const calm = useCalm()

  useEffect(() => {
    const tip = ref.current
    if (!mouse || !tip) return undefined
    const to = { x: 0, y: 0 }
    const at = { x: 0, y: 0 }
    let frame = 0
    let over = null // the thing under the pointer
    let quiet = null // already pressed: no need to explain it again
    const place = () => {
      const k = calm ? 1 : 0.24
      at.x += (to.x - at.x) * k
      at.y += (to.y - at.y) * k
      tip.style.transform = `translate3d(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px, 0)`
      frame = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.4 ? requestAnimationFrame(place) : 0
    }
    const show = (el) => {
      const text = el && el !== quiet ? el.dataset.tip : ''
      if (text) tip.textContent = text
      tip.toggleAttribute('data-on', Boolean(text))
    }
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const el = e.target.closest?.('[data-tip]') || null
      const width = tip.offsetWidth || 120
      to.x = e.clientX + 16 + width > window.innerWidth - 8 ? e.clientX - 12 - width : e.clientX + 16
      to.y = Math.min(e.clientY + 18, window.innerHeight - 34)
      if (el !== over) {
        if (!over || !tip.hasAttribute('data-on')) Object.assign(at, to)
        over = el
        if (el !== quiet) quiet = null
        show(el)
      }
      if (!frame) frame = requestAnimationFrame(place)
    }
    const onDown = () => {
      quiet = over
      show(null)
    }
    const hide = () => {
      over = null
      show(null)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true, capture: true })
    window.addEventListener('wheel', hide, { passive: true, capture: true })
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown, { capture: true })
      window.removeEventListener('wheel', hide, { capture: true })
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  }, [mouse, calm])

  return mouse ? <span ref={ref} className="pointer-tip" aria-hidden="true" /> : null
}
