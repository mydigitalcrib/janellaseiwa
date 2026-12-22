// Paper that bends. While a sheet turns, the page you see is a copy of its two faces cut
// into bands, each hinged to the one before, so the sheet curves as it goes over the
// rings: the free edge leads on the way up and trails on the way down. Once the sheet
// lies flat again the copy is thrown away and the real page (sharp text, live buttons)
// is back.
const CURVE = 52 // the most the sheet curves from the rings to its edge, in degrees

const el = (className, parent) => {
  const n = document.createElement('div')
  n.className = className
  parent?.append(n)
  return n
}

// A still copy of a page: same size, nothing to press, nothing playing
export function still(paper) {
  const copy = paper.cloneNode(true)
  const typed = paper.querySelectorAll('input, textarea, select')
  copy.querySelectorAll('input, textarea, select').forEach((n, i) => {
    n.value = typed[i].value
  })
  copy.removeAttribute('data-shown')
  copy.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
  copy.querySelectorAll('img').forEach((n) => {
    n.loading = 'eager'
    n.decoding = 'sync'
  })
  copy.querySelectorAll('video').forEach((n) => {
    const img = document.createElement('img')
    img.src = n.poster
    img.style.cssText = n.style.cssText
    n.replaceWith(img)
  })
  return copy
}

const rad = Math.PI / 180
// how dark each side is at an angle: the light comes from above, a little to the left
const frontShade = (a) => 0.32 * Math.sin(Math.min(Math.max(a, 0), 90) * rad) ** 1.3
const backShade = (a) => 0.27 * Math.sin(Math.min(Math.max(180 - a, 0), 90) * rad) ** 1.2

// host: an empty box over the sheet; front, back: its two .paper elements
export function bendSheet({ host, front, back, height, gap, arriving }) {
  const BANDS = Math.min(10, Math.max(7, Math.round(height / 40))) // more on tall pages
  host.style.perspective = '2400px'
  host.style.perspectiveOrigin = `50% ${-gap}px`
  const castLower = el('cast cast-lower', host)
  const castUpper = el('cast cast-upper', host)
  castUpper.style.top = `${-2 * gap - height}px`
  const spine = el('band', host)
  spine.style.top = `${-gap}px`
  spine.style.height = '0px'
  const size = height / BANDS
  const copies = { front: still(front), back: still(back) }
  copies[arriving].dataset.arriving = 'true'
  const bands = []
  let parent = spine
  for (let i = 0; i < BANDS; i++) {
    const band = el('band', parent)
    band.style.top = `${i ? size : gap}px`
    band.style.height = `${size}px`
    const shades = ['front', 'back'].map((side) => {
      const face = el(`band-face band-${side}`, band)
      const page = el('band-page', face)
      page.style.height = `${height}px`
      page.style.top = `${side === 'front' ? -i * size : -(height - (i + 1) * size)}px`
      page.append(i === BANDS - 1 ? copies[side] : copies[side].cloneNode(true))
      return el('band-shade', face)
    })
    bands.push({ band, shades })
    parent = band
  }

  return {
    set(angle) {
      const curve = CURVE * Math.sin(2 * angle * rad)
      const base = angle - curve / 2
      const step = curve / BANDS
      spine.style.transform = `rotateX(${base}deg)`
      bands.forEach(({ band, shades }, i) => {
        if (i) band.style.transform = `rotateX(${step}deg)`
        const a = base + step * (i - 0.5)
        const b = base + step * (i + 0.5)
        shades[0].style.setProperty('--from', frontShade(a).toFixed(3))
        shades[0].style.setProperty('--to', frontShade(b).toFixed(3))
        // the back is upside down: its far end is on top
        shades[1].style.setProperty('--from', backShade(b).toFixed(3))
        shades[1].style.setProperty('--to', backShade(a).toFixed(3))
      })
      const reach = Math.cos(angle * rad) * height
      castLower.style.setProperty('--reach', `${Math.max(0, reach).toFixed(1)}px`)
      castLower.style.opacity = Math.min(1, Math.max(0, (105 - angle) / 60)).toFixed(3)
      castUpper.style.setProperty('--reach', `${Math.max(0, -reach).toFixed(1)}px`)
      castUpper.style.opacity = Math.min(1, Math.max(0, (angle - 75) / 60)).toFixed(3)
    },
    remove() {
      host.replaceChildren()
    },
  }
}
