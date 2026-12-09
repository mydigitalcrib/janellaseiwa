// Three small secrets (documented in README.md so Michelle knows them):
//   1. Type "herh" anywhere (outside a form field): a burst of stickers.
//   2. Press the logo five times in a row: the diary's secret page.
//   3. Type "cheese": a camera flash, for the photographer (no flash in Calm mode).
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useCalm } from '../lib/prefs.jsx'
import { Sparkle } from './Decor.jsx'

const BURST = ['Herh!', '✦', 'TEW GOOD', '😭', '✦', 'I CAN NEVER AGE', '🤣', '✦', 'Send H.E.L.P', '🥹', '✦', 'lock in, twin']
const tones = ['bg-honey-gold text-velvet-night', 'bg-rose-bare text-velvet-night', 'bg-burgundy text-silk-ivory', 'bg-nude-ember text-velvet-night', 'bg-deep-olive text-silk-ivory']

export function EasterEggs() {
  const calm = useCalm()
  const [burst, setBurst] = useState(0)
  const [flash, setFlash] = useState(0)
  const [toast, setToast] = useState('')
  const secretRef = useRef(null)
  const typed = useRef('')
  const logoClicks = useRef([])

  useEffect(() => {
    const onKey = (e) => {
      const t = e.target
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (e.key.length !== 1) return
      typed.current = (typed.current + e.key.toLowerCase()).slice(-10)
      if (typed.current.endsWith('herh')) {
        typed.current = ''
        setBurst((n) => n + 1)
        setToast('Herh! You found a secret. ✦')
      } else if (typed.current.endsWith('cheese')) {
        typed.current = ''
        if (!calm) setFlash((n) => n + 1)
        setToast('Say cheese! Her studio CensoredVisions shared its first shoot in 2022.')
      }
    }
    const onLogo = () => {
      const now = Date.now()
      logoClicks.current = [...logoClicks.current.filter((t) => now - t < 2500), now]
      if (logoClicks.current.length >= 5) {
        logoClicks.current = []
        secretRef.current?.showModal()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('jd:logo-sparkle', onLogo)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('jd:logo-sparkle', onLogo)
    }
  }, [calm])

  useEffect(() => {
    if (!toast) return undefined
    const t = setTimeout(() => setToast(''), 3800)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <>
      {/* 1. sticker burst */}
      <AnimatePresence>
        {burst > 0 && !calm && (
          <div key={burst} className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
            {BURST.map((word, i) => {
              const angle = (i / BURST.length) * Math.PI * 2
              const dist = 180 + (i % 3) * 90
              return (
                <motion.span
                  key={i}
                  className={`absolute left-1/2 top-1/2 rounded-full px-3 py-1 font-semibold shadow-[var(--shadow-paper)] ${tones[i % tones.length]}`}
                  initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                  animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: 1, opacity: [1, 1, 0], rotate: (i % 2 ? 1 : -1) * 25 }}
                  transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={() => i === 0 && setBurst(0)}
                >
                  {word}
                </motion.span>
              )
            })}
          </div>
        )}
      </AnimatePresence>

      {/* 3. camera flash */}
      <AnimatePresence>
        {flash > 0 && (
          <motion.div
            key={flash}
            className="pointer-events-none fixed inset-0 z-[70] bg-silk-ivory"
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            onAnimationComplete={() => setFlash(0)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* toast */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[65] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ y: 30, opacity: 0, rotate: -2 }}
              animate={{ y: 0, opacity: 1, rotate: -1 }}
              exit={{ y: 30, opacity: 0 }}
              className="rounded-full bg-velvet-night px-5 py-3 text-sm font-semibold text-silk-ivory shadow-[var(--shadow-lifted)]"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* 2. the secret page */}
      <dialog
        ref={secretRef}
        aria-labelledby="secret-title"
        className="m-auto w-[min(28rem,92vw)] rounded-[var(--radius-card)] bg-transparent p-0 backdrop:bg-velvet-night/70"
        onClick={(e) => e.target === secretRef.current && secretRef.current.close()}
      >
        <div className="ruled relative bg-silk-ivory px-7 pb-8 pt-10">
          <Sparkle className="absolute right-6 top-6 size-8 text-honey-gold" twinkle />
          <p className="kicker">Page ✦ (the secret one)</p>
          <h2 id="secret-title" className="mt-2 display-md">
            You found the secret page.
          </h2>
          <p className="hand mt-4 text-3xl leading-tight text-burgundy">Diary rule no. 1: laugh at least once a day.</p>
          <p className="mt-4 text-blushed-earth">
            And in Janella’s own words, on her second wedding anniversary: <strong className="text-burgundy">“I CAN NEVER AGE.”</strong>
          </p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => secretRef.current?.close()}>
            Close the diary
          </button>
        </div>
      </dialog>
    </>
  )
}
