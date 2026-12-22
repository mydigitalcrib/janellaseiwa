// The menu: one thin line across the top of the desk (Michelle, 8 Dec 2026: "el menú
// puede ir arriba como una línea minimalista"). Pointing at a section lets a paper card
// down with the pages inside it, so any page is one click away. Tablets and phones get
// a "Menu" button that opens the same list on the whole screen.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { photoByName } from '../content/photos.js'
import { routes } from '../content/routes.js'
import { site } from '../content/site.js'
import { useCalm } from '../lib/prefs.jsx'
import { Link, useRouter } from '../lib/router.jsx'
import { photoUrl } from './PhotoViewer.jsx'

const sections = routes.filter((r) => !r.hidden)
const line = sections.filter((r) => r.key !== 'work')
const work = sections.find((r) => r.key === 'work')

// The full logo, used on paper (the media kit page)
export function Logo() {
  return (
    <span className="group flex items-baseline gap-1.5 leading-none">
      <span className="font-display text-[1.05rem] italic text-blushed-earth">the</span>
      <span className="font-display text-2xl tracking-tight text-burgundy">Janella</span>
      <span className="script -ml-0.5 text-3xl text-honey-gold">Diaries</span>
    </span>
  )
}

function LineLogo() {
  return (
    <span className="flex items-baseline gap-1.5 whitespace-nowrap leading-none text-silk-ivory">
      <span className="font-display text-[1.2rem] tracking-tight">Janella</span>
      <span className="script text-[1.6rem] leading-none">Seiwa</span>
    </span>
  )
}

// The card under a section: a photo and its pages
function Card({ r, side }) {
  const calm = useCalm()
  const photo = photoByName(r.photo)
  return (
    <motion.div
      className={`menu-card is-${side}`}
      initial={calm ? { opacity: 0 } : { opacity: 0, rotateX: -38, y: -4 }}
      animate={calm ? { opacity: 1 } : { opacity: 1, rotateX: 0, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ type: 'spring', stiffness: 320, damping: 26, opacity: { duration: 0.12 } }}
      style={{ transformPerspective: 900 }}
    >
      <img src={photoUrl(photo, true)} alt="" draggable="false" style={{ objectPosition: photo.focus }} />
      <ul>
        {r.pages.map((p) => (
          <li key={p.to}>
            <Link to={p.to}>{p.label}</Link>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function Item({ r, active, lit, open, onReach, onLeave, side = 'left', className, children }) {
  return (
    <li
      className="menu-item"
      onPointerEnter={(e) => e.pointerType === 'mouse' && onReach(r.key)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && onLeave()}
      onFocus={(e) => e.target.matches(':focus-visible') && onReach(r.key, true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onLeave(true)}
    >
      <Link to={r.path} aria-current={active ? 'page' : undefined} className={className}>
        {children ?? r.nav}
        {lit && <motion.span layoutId="nav-line" className="menu-line" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
      </Link>
      <AnimatePresence>{open && r.pages && <Card r={r} side={side} />}</AnimatePresence>
    </li>
  )
}

export function Header({ className = '' }) {
  const { pathname, hash, nonce, route } = useRouter()
  const menuRef = useRef(null)
  const [reached, setReached] = useState(null)
  const timer = useRef(0)

  const reach = (key, now = false) => {
    clearTimeout(timer.current)
    if (now || reached) setReached(key)
    else timer.current = setTimeout(() => setReached(key), 110)
  }
  const leave = (now = false) => {
    clearTimeout(timer.current)
    if (now) setReached(null)
    else timer.current = setTimeout(() => setReached(null), 220)
  }

  // every choice puts the menu away
  useEffect(() => {
    clearTimeout(timer.current)
    setReached(null)
    if (menuRef.current?.open) menuRef.current.close()
  }, [pathname, hash, nonce])

  useEffect(() => {
    if (!reached) return undefined
    const onKey = (e) => e.key === 'Escape' && setReached(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [reached])

  const here = route?.key
  const lit = line.some((r) => r.key === reached) ? reached : here
  const item = (r) => ({ r, active: here === r.key, open: reached === r.key, onReach: reach, onLeave: leave })

  return (
    <header className={`z-50 shrink-0 text-silk-ivory ${className}`}>
      <div className="menu-bar">
        <Link to="/" className="rounded-sm py-1" aria-label="Janella Seiwa, home">
          <LineLogo />
        </Link>

        <nav aria-label="Main">
          <ol className="flex">
            {line.map((r) => (
              <Item key={r.key} {...item(r)} lit={lit === r.key} className="menu-link" />
            ))}
          </ol>
        </nav>

        <div className="flex items-center gap-4">
          <ul className="flex">
            <Item {...item(work)} open={reached === 'work'} side="right" className="menu-cta" />
          </ul>
          <button type="button" className="menu-open" aria-haspopup="dialog" onClick={() => menuRef.current?.showModal()}>
            <span aria-hidden="true">
              <i />
              <i />
            </span>
            Menu
          </button>
        </div>
      </div>

      <dialog ref={menuRef} aria-label="Menu" className="menu-sheet">
        <div className="on-dark flex min-h-full flex-col px-6 pb-8 pt-4 sm:px-10">
          <div className="flex items-center justify-between">
            <LineLogo />
            <button type="button" onClick={() => menuRef.current?.close()} className="menu-close">
              Close
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav aria-label="All pages" className="my-auto py-6">
            <ol>
              {sections.map((r) => (
                <li key={r.key} className="menu-row">
                  <Link to={r.path} tabIndex={-1} aria-hidden="true" className="menu-row-photo">
                    <img src={photoUrl(photoByName(r.photo), true)} alt="" loading="lazy" style={{ objectPosition: photoByName(r.photo).focus }} />
                  </Link>
                  <Link to={r.path} aria-current={here === r.key ? 'page' : undefined} className="menu-row-title">
                    {r.nav}
                  </Link>
                  {r.pages && (
                    <ul>
                      {r.pages.map((p) => (
                        <li key={p.to}>
                          <Link to={p.to}>{p.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="text-sm text-nude-ember">
            Brand partnerships:{' '}
            <a className="underline" href={`mailto:${site.contact.email}`}>
              {site.contact.name}, Stride Talent
            </a>
          </p>
        </div>
      </dialog>
    </header>
  )
}
