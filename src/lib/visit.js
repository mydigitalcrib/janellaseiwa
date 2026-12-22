// What a visitor has already seen or done during this visit (sessionStorage).
const KEYS = { opened: 'jd-opened', guide: 'jd-guide', turned: 'jd-turned' }

export function did(what) {
  try {
    return window.sessionStorage.getItem(KEYS[what]) === '1'
  } catch {
    return false
  }
}

export function remember(what) {
  try {
    window.sessionStorage.setItem(KEYS[what], '1')
  } catch {
    /* private browsing: it may come up again */
  }
}
