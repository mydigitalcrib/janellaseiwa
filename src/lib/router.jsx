// A tiny router (no dependency): clean URLs with the History API, page titles,
// scroll and focus handling, and a live region that announces each new page.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { findRoute, notFound } from '../content/routes.js'

const RouterContext = createContext(null)

// The site can live under a sub-path (GitHub Pages: /janellaseiwa/), set by Vite's
// `base` (SITE_BASE at build time). Pages and links use plain paths like "/watch";
// withBase() adds the prefix for the address bar, stripBase() takes it off again.
const BASE = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '')
export const withBase = (to) => (BASE && typeof to === 'string' && to.startsWith('/') && !to.startsWith('//') ? BASE + to : to)
const stripBase = (p) => (BASE && (p === BASE || p.startsWith(`${BASE}/`)) ? p.slice(BASE.length) || '/' : p)

function readLocation(nonce = 0) {
  return { pathname: stripBase(window.location.pathname), hash: window.location.hash, nonce }
}

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(() => readLocation())
  const counter = useRef(0)

  useEffect(() => {
    const onPop = () => setLoc(readLocation(++counter.current))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to, { replace = false } = {}) => {
    const url = new URL(withBase(to), window.location.href)
    if (url.origin !== window.location.origin) {
      window.location.assign(url.href)
      return
    }
    const next = url.pathname + url.search + url.hash
    if (replace) window.history.replaceState({}, '', next)
    else window.history.pushState({}, '', next)
    setLoc({ pathname: stripBase(url.pathname), hash: url.hash, nonce: ++counter.current })
  }, [])

  const value = useMemo(() => {
    const route = findRoute(loc.pathname)
    return { ...loc, route, meta: route || notFound, navigate }
  }, [loc, navigate])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

export function Link({ to, children, onClick, target, ...rest }) {
  const { navigate } = useRouter()
  const external = /^(https?:|mailto:|tel:)/.test(to)
  const handle = (e) => {
    onClick?.(e)
    if (external || target || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={external ? to : withBase(to)} onClick={handle} target={target} {...(external ? { rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}

// Title, description, scroll position, focus and announcement on every page change.
// In the flip book ({ book: true }) the window never scrolls: the book itself opens
// the sheet that holds a #anchor, so only focus and the announcement happen here.
export function useRouteEffects(mainRef, { book = false } = {}) {
  const { pathname, hash, nonce, meta } = useRouter()
  const [announcement, setAnnouncement] = useState('')
  const first = useRef(true)

  useEffect(() => {
    document.title = meta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', meta.description)
  }, [meta])

  useEffect(() => {
    const isFirst = first.current
    first.current = false
    if (book) {
      if (!isFirst) {
        mainRef.current?.focus({ preventScroll: true })
        setAnnouncement(meta.title)
      }
      return undefined
    }
    const scrollToHash = () => {
      const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ block: 'start' })
        if (!isFirst) {
          el.setAttribute('tabindex', '-1')
          el.focus({ preventScroll: true })
        }
        return true
      }
      return false
    }
    if (hash) {
      // the page may still be loading: look for the anchor until it is there
      let tries = 0
      let t = 0
      const look = () => {
        if (scrollToHash()) return
        if (tries === 0) window.scrollTo(0, 0)
        if (++tries < 40) t = setTimeout(look, 80)
      }
      t = setTimeout(look, 60)
      return () => clearTimeout(t)
    }
    if (!isFirst) {
      window.scrollTo(0, 0)
      mainRef.current?.focus({ preventScroll: true })
      setAnnouncement(meta.title)
    }
    return undefined
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, nonce])

  return announcement
}
