// The binder's shared state. The site's pages, in menu order, are one binder lying
// open: one page above the rings, one below. Turning past the last spread of a
// page opens the next page; turning back past the first spread opens the
// previous one at its last spread.
//
// Separate contexts on purpose: the controls never change (so pages don't
// re-render when the counter moves), the status feeds the page counter, and the
// page size lets a page decide how much fits on it.
import { createContext, useContext, useMemo, useRef, useState } from 'react'
import { routes } from '../content/routes.js'

export const sequence = routes.filter((r) => !r.hidden)

export function routeIndex(route) {
  return route ? sequence.findIndex((r) => r.key === route.key) : -1
}
export function nextRoute(route) {
  const i = routeIndex(route)
  return i >= 0 && i < sequence.length - 1 ? sequence[i + 1] : null
}
export function prevRoute(route) {
  const i = routeIndex(route)
  return i > 0 ? sequence[i - 1] : null
}

const BookApi = createContext(null)
const BookStatus = createContext(null)
const PageSize = createContext(null)
// How the page layer appeared: { dir: 1 | -1, animate: boolean } (set by App per page)
export const TurnContext = createContext({ dir: 1, animate: false })

export function BookProvider({ children }) {
  const [status, setStatus] = useState({ index: 0, count: 1, label: '', hasPrev: false, hasNext: true })
  const [announcement, setAnnouncement] = useState('')
  // one page of the open binder, in pixels (null in Calm mode)
  const [size, setSize] = useState(null)
  // the open book's controls: { next(), prev(), go(i) }
  const controls = useRef({ next() {}, prev() {}, go() {} })
  // where the next page should open: { path, at: 'last' } when turning backwards
  const entry = useRef(null)

  const api = useMemo(() => ({ setStatus, setAnnouncement, setSize, controls, entry }), [])
  const info = useMemo(() => ({ ...status, announcement }), [status, announcement])

  return (
    <BookApi.Provider value={api}>
      <PageSize.Provider value={size}>
        <BookStatus.Provider value={info}>{children}</BookStatus.Provider>
      </PageSize.Provider>
    </BookApi.Provider>
  )
}

export function useBookApi() {
  return useContext(BookApi)
}

export function useBookStatus() {
  return useContext(BookStatus)
}

// { w, h, gap, strip } of one page, or null when the pages stack (Calm mode)
export function usePageSize() {
  return useContext(PageSize)
}

export function useTurn() {
  return useContext(TurnContext)
}
