// The menu: one thin, minimal line across the top of the desk (Michelle, 8 Dec
// 2026: "el menú puede ir arriba como una línea minimalista"). Page names are
// separated by slashes, like the index line of a portfolio. On phones the line
// keeps the logo and a "Contents" button that opens the table of contents.
import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { routes } from '../content/routes.js'
import { site } from '../content/site.js'
import { usePrefs } from '../lib/prefs.jsx'
import { Link, useRouter } from '../lib/router.jsx'
import { Sparkle } from './Decor.jsx'

const navRoutes = routes.filter((r) => !r.hidden && r.key !== 'home' && r.key !== 'work')

// The full logo, used on paper (the media kit page)
export function Logo() {
  return (
    <span className="group flex items-baseline gap-1.5 leading-none">
      <span className="relative top-0.5 inline-block text-honey-gold transition-transform duration-500 group-hover:rotate-90">
        <Sparkle className="size-5" />
      </span>
      <span className="font-display text-[1.05rem] italic text-blushed-earth">the</span>
      <span className="font-display text-2xl tracking-tight text-burgundy">Janella</span>
      <span className="script -ml-0.5 text-3xl text-honey-gold">Diaries</span>
    </span>
  )
}

function LineLogo() {
  return (
    <span className="group flex items-baseline gap-1.5 whitespace-nowrap leading-none text-silk-ivory">
      <Sparkle className="relative top-px size-3.5 self-center text-honey-gold transition-transform duration-500 group-hover:rotate-90" />
      <span className="font-display text-[1.05rem] tracking-tight">Janella</span>
      <span className="script text-[1.45rem] leading-none text-nude-ember">Seiwa</span>
    </span>
  )
}

export function CalmToggle({ className = '' }) {
  const { calm, setCalm } = usePrefs()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={calm}
      onClick={() => setCalm(!calm)}
      className={`items-center gap-2 whitespace-nowrap font-mono text-[0.68rem] uppercase tracking-[0.18em] transition-colors hover:text-silk-ivory ${className}`}
      title={calm ? 'Calm mode is on: one long page, no animation' : 'Calm mode: one long page, no animation'}
    >
      <span aria-hidden="true" className="relative inline-block h-3 w-6 rounded-full border border-current">
        <span className={`absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-current transition-[left] ${calm ? 'left-[0.85rem]' : 'left-0.5'}`} />
      </span>
      Calm
    </button>
  )
}

export function Header({ className = '' }) {
  const { pathname, route } = useRouter()
  const menuRef = useRef(null)

  // close the phone menu when the page changes
  useEffect(() => {
    if (menuRef.current?.open) menuRef.current.close()
  }, [pathname])

  const logoClick = () => window.dispatchEvent(new CustomEvent('jd:logo-sparkle'))

  return (
    <header className={`z-50 shrink-0 text-nude-ember ${className}`}>
      <div className="mx-auto flex h-11 max-w-[1320px] items-center justify-between gap-5 border-b border-silk-ivory/15 px-3 sm:px-5 [@media(max-height:640px)]:h-9">
        {/* Easter egg: press the logo 5 times in a row */}
        <Link to="/" onClick={logoClick} className="rounded-sm py-1" aria-label="Janella Seiwa, home" aria-current={route?.key === 'home' ? 'page' : undefined}>
          <LineLogo />
        </Link>

        <nav aria-label="Main" className="hidden min-w-0 lg:block">
          <ol className="flex items-center font-mono text-[0.68rem] uppercase tracking-[0.18em]">
            {navRoutes.map((r, i) => {
              const active = route?.key === r.key
              return (
                <li key={r.key} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden="true" className="px-2.5 text-silk-ivory/30 xl:px-3">
                      /
                    </span>
                  )}
                  <Link
                    to={r.path}
                    aria-current={active ? 'page' : undefined}
                    className={`relative whitespace-nowrap py-1 transition-colors ${active ? 'text-silk-ivory' : 'hover:text-silk-ivory'}`}
                  >
                    {r.nav}
                    {active && (
                      <motion.span
                        layoutId="nav-line"
                        className="absolute inset-x-0 -bottom-[0.55rem] h-px bg-honey-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <CalmToggle className="hidden sm:inline-flex" />
          <Link
            to="/work-with-me"
            aria-current={route?.key === 'work' ? 'page' : undefined}
            className="whitespace-nowrap rounded-full bg-honey-gold px-3 py-1.5 sm:px-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-velvet-night transition-colors hover:bg-silk-ivory"
          >
            Work with me
          </Link>
          <button
            type="button"
            className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-silk-ivory lg:hidden"
            aria-haspopup="dialog"
            onClick={() => menuRef.current?.showModal()}
          >
            <span className="flex flex-col gap-[3px]" aria-hidden="true">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </span>
            <span className="sr-only sm:not-sr-only">Contents</span>
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Contents"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-burgundy p-0 text-silk-ivory backdrop:bg-velvet-night/60 lg:hidden"
      >
        <div className="on-dark flex h-full flex-col overflow-y-auto px-6 pb-10 pt-5">
          <div className="flex items-center justify-between">
            <p className="kicker">Contents · {site.brand}</p>
            <button type="button" onClick={() => menuRef.current?.close()} className="chip text-silk-ivory" aria-label="Close contents">
              Close ✕
            </button>
          </div>
          <nav aria-label="Main" className="mt-8">
            <ol className="space-y-1">
              {routes
                .filter((r) => !r.hidden)
                .map((r, i) => (
                  <li key={r.key}>
                    <Link
                      to={r.path}
                      aria-current={route?.key === r.key ? 'page' : undefined}
                      className="group flex items-baseline gap-4 border-b border-nude-ember/30 py-3"
                    >
                      <span className="font-mono text-xs text-nude-ember">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex flex-col">
                        <span className={`font-display text-3xl text-silk-ivory ${route?.key === r.key ? 'underline decoration-honey-gold decoration-1 underline-offset-[6px]' : ''}`}>
                          {r.nav}
                        </span>
                        <span className="hand text-xl text-nude-ember">{r.tagline}</span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ol>
          </nav>
          <CalmToggle className="mt-8 inline-flex self-start text-nude-ember" />
          <p className="mt-auto pt-10 text-sm text-nude-ember">
            Brand partnerships: <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.name}, Stride Talent</a>
          </p>
        </div>
      </dialog>
    </header>
  )
}
