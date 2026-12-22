// How the site moves and lies: it follows the visitor's system setting for reduced
// motion, and phones get one long page. (The on-page "Calm" switch was removed on
// 22 Dec 2026, at Michelle's request.)
import { useEffect, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'

export function PrefsProvider({ children }) {
  useEffect(() => {
    try {
      window.localStorage.removeItem('jd-calm') // left by the old switch
    } catch {
      /* private browsing */
    }
  }, [])
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

// True when the visitor's system asks for as little motion as possible.
export function useCalm() {
  return Boolean(useReducedMotion())
}

function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

// True when the pages sit one under the other and the site scrolls normally: on
// phones (and very short screens), where a binder page is too small to hold a page
// without scrolling inside it.
export const STACK_QUERY = '(max-width: 639px), (max-height: 479px)'
export function useStacked() {
  return useMedia(STACK_QUERY)
}

// True on devices with a precise pointer (a mouse or a trackpad).
export function useFinePointer(minWidth = 0) {
  return useMedia(`(pointer: fine) and (min-width: ${minWidth}px)`)
}
