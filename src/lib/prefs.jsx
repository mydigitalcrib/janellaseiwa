// Motion preferences: follows the visitor's system setting (prefers-reduced-motion)
// and adds an on-page "Calm mode" switch that turns every animation off.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'

const PrefsContext = createContext({ calm: false, setCalm: () => {} })

function readCalm() {
  try {
    return window.localStorage.getItem('jd-calm') === '1'
  } catch {
    return false
  }
}

export function PrefsProvider({ children }) {
  const [calm, setCalm] = useState(readCalm)

  useEffect(() => {
    document.documentElement.dataset.calm = calm ? 'true' : 'false'
    try {
      window.localStorage.setItem('jd-calm', calm ? '1' : '0')
    } catch {
      /* private mode: the switch still works for this visit */
    }
  }, [calm])

  const value = useMemo(() => ({ calm, setCalm }), [calm])
  return (
    <PrefsContext.Provider value={value}>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>{children}</MotionConfig>
    </PrefsContext.Provider>
  )
}

export function usePrefs() {
  return useContext(PrefsContext)
}

// True when motion should be kept to a minimum (system setting or Calm mode).
export function useCalm() {
  const { calm } = useContext(PrefsContext)
  const system = useReducedMotion()
  return calm || Boolean(system)
}

// True when the pages sit one under the other and the site scrolls normally: in
// Calm mode, and always on phones (and very short screens), where a binder page is
// too small to hold a page without scrolling inside it.
export const STACK_QUERY = '(max-width: 639px), (max-height: 479px)'
export function useStacked() {
  const { calm } = useContext(PrefsContext)
  const [small, setSmall] = useState(() => typeof window !== 'undefined' && window.matchMedia(STACK_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(STACK_QUERY)
    const on = () => setSmall(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return calm || small
}

// True on devices with a precise pointer and a wide screen (drag is enabled there).
export function useFinePointer(minWidth = 1024) {
  const query = `(pointer: fine) and (min-width: ${minWidth}px)`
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
