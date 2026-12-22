// Her photos on the binder pages. Every photo opens in the viewer (PhotoViewer.jsx).
//   Pic         one photo that fills its frame
//   PhotoStrip  tall photos and clips side by side; the one you point at opens up
//   Prints      loose prints lying on the page, to drag around
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'motion/react'
import { photoByName } from '../content/photos.js'
import { mediaUrl } from '../content/videos.js'
import { useCalm, useStacked } from '../lib/prefs.jsx'
import { useShown } from '../lib/shown.jsx'
import { photoUrl, usePhotoViewer } from './PhotoViewer.jsx'
import { useVideoModal } from './VideoModal.jsx'

export function PhotoImg({ name, sizes = '(max-width: 639px) 90vw, 30vw', alt = '', className = '' }) {
  const p = photoByName(name)
  return (
    <img
      src={photoUrl(p, true)}
      srcSet={`${photoUrl(p, true)} ${p.sw}w, ${photoUrl(p)} ${p.w}w`}
      sizes={sizes}
      alt={alt}
      decoding="async"
      draggable="false"
      className={className}
      style={{ objectPosition: p.focus }}
    />
  )
}

// `list`: the photos the viewer's arrows go through
export function Pic({ name, list, className = '', sizes }) {
  const { open } = usePhotoViewer()
  const p = photoByName(name)
  return (
    <button type="button" className={`pic ${className}`} onClick={(e) => open(name, list, e.currentTarget)} aria-label={`Enlarge photo: ${p.alt}`} data-tip="See it bigger">
      <PhotoImg name={name} sizes={sizes} />
    </button>
  )
}

// A post in a strip or on a stage: its photo, or its video, which plays (muted) when `playing`
export function StripClip({ video, playing }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [playing])
  if (!video.file) return <img src={mediaUrl(video.photo)} alt="" draggable="false" style={{ objectPosition: video.focus }} />
  return (
    <video
      ref={ref}
      src={mediaUrl(video.file)}
      poster={mediaUrl(video.poster)}
      style={{ objectPosition: video.focus }}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}

// items: { key, photo: 'name' } or { key, video: {…} }, plus caption, note, onPress.
// `active` (an index, or -1 for none) can be driven from outside, e.g. by an index list.
// `riffle`: the first time the page opens, the strip runs through itself once.
export function PhotoStrip({ items, label, start = 0, active, onActive, riffle = false, className = '' }) {
  const calm = useCalm()
  const stacked = useStacked()
  const photosHere = items.filter((i) => i.photo).map((i) => i.photo)
  const clips = items.filter((i) => i.video).map((i) => i.video)
  const { open: openPhoto } = usePhotoViewer()
  const { open: openVideo } = useVideoModal()
  const [own, setOwn] = useState(start)
  const [touched, setTouched] = useState(false)
  const ref = useRef(null)
  const shown = useShown(ref)
  const at = active ?? own
  // the panels only glide once another one opens, so they never grow in while the page loads
  const [first] = useState(at)
  const [moved, setMoved] = useState(false)
  if (!moved && at !== first) setMoved(true)
  const set = (i) => {
    setOwn(i)
    onActive?.(i)
  }
  const reach = (i) => {
    setTouched(true)
    set(i)
  }
  const wasOpen = useRef(true)

  useEffect(() => {
    if (!riffle || touched || calm || stacked || !shown) return undefined
    const steps = [...items.keys()].slice(1).concat(0)
    const timers = steps.map((i, n) => setTimeout(() => setOwn(i), 1500 + n * 620))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [riffle, touched, calm, stacked, shown])

  return (
    <ul ref={ref} className={`strip ${className}`} data-moved={moved || undefined} aria-label={label} onPointerLeave={(e) => e.pointerType === 'mouse' && start < 0 && set(-1)}>
      {items.map((it, i) => {
        const p = it.photo && photoByName(it.photo)
        const caption = it.caption ?? p?.caption ?? it.video?.title
        return (
          <li key={it.key ?? it.photo ?? it.video.id} data-active={at === i || undefined}>
            <button
              type="button"
              aria-label={it.label ?? (p ? `Enlarge photo: ${p.alt}` : `${it.video.file ? 'Watch' : 'View'} “${it.video.title}”`)}
              aria-pressed={it.onPress ? it.pressed : undefined}
              data-tip={it.onPress ? 'Show these posts' : p || !it.video.file ? 'See it bigger' : 'Play'}
              onPointerEnter={(e) => e.pointerType === 'mouse' && reach(i)}
              onPointerDown={(e) => {
                // a tap on a closed one opens it up first
                wasOpen.current = e.pointerType === 'mouse' || stacked || at === i
              }}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && reach(i)}
              onClick={(e) => {
                if (!wasOpen.current) {
                  wasOpen.current = true
                  reach(i)
                  return
                }
                if (it.onPress) it.onPress()
                else if (p) openPhoto(it.photo, photosHere, e.currentTarget)
                else openVideo(it.video, clips, e.currentTarget)
              }}
            >
              {p ? <PhotoImg name={it.photo} sizes="(max-width: 639px) 60vw, 28vw" /> : <StripClip video={it.video} playing={shown && touched && at === i && !calm && !stacked} />}
              <span className="strip-caption" aria-hidden="true">
                <span>{caption}</span>
                {it.note && <small>{it.note}</small>}
              </span>
              {it.video?.file && !it.onPress && (
                <span className="strip-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------------------------------------------ */
/* Loose prints                                                        */
/* ------------------------------------------------------------------ */
// Where each print lies: a little out of line, never the same tilt twice in a row
function lay(n, round) {
  const wave = (i, k) => Math.sin((i + 1) * 12.9898 * k + round * 78.233)
  const order = [...Array(n).keys()]
  if (round) order.sort((a, b) => wave(a, 3.1) - wave(b, 3.1))
  return order.map((place, i) => ({
    x: n > 1 ? place / (n - 1) : 0.5,
    y: 0.5 + wave(i, 1.7) * 0.5,
    tilt: (i % 2 ? 1 : -1) * (2.5 + Math.abs(wave(i, 2.3)) * 6),
  }))
}

function Print({ name, list, spot, box, bounds, dealt, z, onLift, delay }) {
  const { open } = usePhotoViewer()
  const calm = useCalm()
  const p = photoByName(name)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useMotionValue(0)
  const dragged = useRef(false)
  const placed = useRef(false)
  const swing = useRef(null)
  const h = box.h * 0.8
  const w = h * 0.8
  const tx = spot.x * Math.max(0, box.w - w)
  const ty = spot.y * Math.max(0, box.h - h)

  useEffect(() => {
    if (!box.w) return undefined
    const to = dealt ? [tx, ty, spot.tilt] : [box.w / 2 - w / 2, box.h / 2 - h / 2, spot.tilt / 3]
    if (calm || !placed.current) {
      placed.current = true
      x.set(to[0])
      y.set(to[1])
      rotate.set(to[2])
      return undefined
    }
    const spring = { type: 'spring', stiffness: 120, damping: 18, delay }
    const run = [animate(x, to[0], spring), animate(y, to[1], spring), animate(rotate, to[2], spring)]
    return () => run.forEach((a) => a.stop())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dealt, spot, box.w, box.h, calm])

  return (
    <motion.li
      className="print"
      style={{ x, y, rotate, width: w, height: h, zIndex: z }}
      drag
      dragConstraints={bounds}
      dragElastic={0.12}
      dragTransition={{ power: 0.32, timeConstant: 260 }}
      whileDrag={calm ? undefined : { scale: 1.07 }}
      onDrag={(e, info) => {
        // it swings behind the hand, like paper held by one edge
        if (calm) return
        swing.current?.stop()
        swing.current = animate(rotate, spot.tilt + Math.max(-16, Math.min(16, info.velocity.x / 70)), { type: 'spring', stiffness: 90, damping: 12 })
      }}
      onDragEnd={(e, info) => {
        if (calm) return
        swing.current?.stop()
        swing.current = animate(rotate, spot.tilt + Math.max(-9, Math.min(9, info.velocity.x / 120)), { type: 'spring', stiffness: 60, damping: 9 })
      }}
      onPointerDown={() => {
        dragged.current = false
        onLift()
      }}
      onDragStart={() => {
        dragged.current = true
      }}
    >
      <button type="button" data-tip="Drag it, or click to see it bigger" aria-label={`Enlarge photo: ${p.alt}`} onFocus={onLift} onClick={(e) => !dragged.current && open(name, list, e.currentTarget.firstElementChild)}>
        <PhotoImg name={name} sizes="(max-width: 639px) 60vw, 16vw" />
      </button>
    </motion.li>
  )
}

export function Prints({ names, round = 0, className = '' }) {
  const stacked = useStacked()
  const ref = useRef(null)
  const shown = useShown(ref, { once: true })
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [dealt, setDealt] = useState(false)
  const [pile, setPile] = useState(names)
  const spots = useRef({ round: -1, at: [] })
  if (spots.current.round !== round) spots.current = { round, at: lay(names.length, round) }

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [stacked])

  // the prints wait in a pile and are dealt out once the page has landed
  useEffect(() => {
    if (!shown) return undefined
    const t = setTimeout(() => setDealt(true), 650)
    return () => clearTimeout(t)
  }, [shown])

  if (stacked) return <PhotoStrip items={names.map((photo) => ({ photo }))} label="Photo album" className={className} />
  return (
    <ul ref={ref} className={`prints ${className}`} aria-label="Photo album" data-own-drag="">
      {names.map((name, i) => (
        <Print
          key={name}
          name={name}
          list={names}
          spot={spots.current.at[i]}
          box={box}
          bounds={ref}
          dealt={dealt}
          delay={i * 0.045}
          z={pile.indexOf(name) + 1}
          onLift={() => setPile((o) => (o.at(-1) === name ? o : [...o.filter((n) => n !== name), name]))}
        />
      ))}
    </ul>
  )
}
