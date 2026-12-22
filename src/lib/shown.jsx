// Is this binder page open right now? In the binder, Paper says so; when the pages
// stack (phones, Calm mode), a page counts as open once it scrolls into view.
import { createContext, useContext, useEffect, useState } from 'react'

export const PageShown = createContext(true) // true | false | 'scroll'

// `once`: stays true after the first time (figures that count up, prints dealt out)
export function useShown(ref, { once = false } = {}) {
  const page = useContext(PageShown)
  const [inView, setInView] = useState(false)
  const [been, setBeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (page !== 'scroll' || !el) return undefined
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [page, ref])
  const now = page === 'scroll' ? inView : page
  useEffect(() => {
    if (now) setBeen(true)
  }, [now])
  return once ? been || now : now
}
