// Beyond the camera: Janella's two studios (src/content/studios.js). Studio
// bookings go to each studio's own page; brand partnerships go to Michelle.
import { useRef, useState } from 'react'
import { studios } from '../content/studios.js'
import { videoById } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { ArrowUpRight, Copy, DropCap, EdLink, Headline, IndexList, Kicker, Media, SlashLine, Spread, Title } from '../components/Editorial.jsx'
import { Pic, PhotoStrip, StripClip } from '../components/Photos.jsx'
import { useVideoModal } from '../components/VideoModal.jsx'
import { useCalm } from '../lib/prefs.jsx'
import { useShown } from '../lib/shown.jsx'

const [cv, cipher] = studios

// Janella at work, then one picture from each studio and one from each of its films
const COVER = [
  { photo: 'camera' },
  { video: videoById('cv-outta-this-world'), note: cv.name, studio: cv.id },
  { video: videoById('cipher-aniefiok-patricia'), note: cipher.name, studio: cipher.id },
  { video: videoById('cv-drunk-with-new-wine'), note: cv.name },
  { video: videoById('cipher-iphone-wedding'), note: cipher.name },
]

function Cover() {
  const [point, setPoint] = useState(null)
  return (
    <Spread label="Beyond the camera" cols="minmax(0, 1fr) 60%">
      <Copy className="gap-[0.7em]">
        <Title as="h1" word="Beyond" script="the camera" />
        <DropCap>
          Janella founded two creative studios: CensoredVisions, for editorial photography and creative direction, and Cipher 5tudios, for photography
          and short-form video.
        </DropCap>
        <nav aria-label="Her studios" className="mt-auto">
          <IndexList
            items={studios.map((s) => ({
              key: s.id,
              label: s.name,
              sup: s.since,
              to: `/beyond-the-camera#${s.id}`,
              onPoint: () => setPoint(COVER.findIndex((c) => c.studio === s.id)),
            }))}
          />
        </nav>
      </Copy>
      <Media>
        <PhotoStrip items={COVER} label="Janella at work, and her studios’ work" active={point ?? undefined} onActive={() => setPoint(null)} />
      </Media>
    </Spread>
  )
}

// The studio's projects, with a picture of the one you point at beside the list
function StudioPage({ studio, children }) {
  const { open } = useVideoModal()
  const calm = useCalm()
  const stage = useRef(null)
  const shown = useShown(stage)
  const work = studio.projects.map((p) => (p.videoId ? videoById(p.videoId) : null))
  const works = work.filter(Boolean)
  const [at, setAt] = useState(() => work.findIndex(Boolean))
  const [pointed, setPointed] = useState(false)
  const point = (i) => {
    setPointed(true)
    if (work[i]) setAt(i)
  }
  return (
    <Spread id={studio.id} label={studio.name} cols="minmax(0, 1.05fr) minmax(0, 1fr) min(88cqh, 26%)">
      <Copy className="gap-[0.55em]">{children}</Copy>
      <Copy>
        <p className="ed-label">Projects</p>
        <ul className="grid">
          {studio.projects.map((p, i) => (
            <li key={p.title} className="border-t border-velvet-night/30">
              <a
                href={work[i]?.url || p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-row"
                data-active={at === i || undefined}
                onPointerEnter={() => point(i)}
                onFocus={() => point(i)}
                onClick={(e) => {
                  if (!work[i]) return
                  e.preventDefault()
                  open(work[i], works, e.currentTarget)
                }}
              >
                <span className="min-w-0">
                  <b className="text-[0.8em]">{p.title}</b>
                  <span className="ed-small block">
                    {p.year}, {p.note}
                  </span>
                </span>
                {work[i] ? <span className="ed-small shrink-0">{work[i].file ? 'Watch' : 'View'}</span> : <ArrowUpRight />}
                {!work[i] && <span className="sr-only"> (opens the post in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </Copy>
      <Media>
        <div ref={stage} className="stage">
          {work.map(
            (v, i) =>
              v && (
                <button key={v.id} type="button" tabIndex={at === i ? 0 : -1} className={`pic ${at === i ? 'is-on' : ''}`} onClick={(e) => open(v, works, e.currentTarget)} aria-label={`${v.file ? 'Watch' : 'View'} “${v.title}”`}>
                  <StripClip video={v} playing={shown && pointed && at === i && !calm} />
                </button>
              ),
          )}
        </div>
      </Media>
    </Spread>
  )
}

function CensoredVisions() {
  return (
    <StudioPage studio={cv}>
      <Kicker lines={[cv.kind, `Since ${cv.since}`]} />
      <h2 className="ed-chapter-title">{cv.name}</h2>
      <SlashLine items={cv.services.map((s) => ({ key: s, label: s }))} />
      <DropCap>{cv.description}</DropCap>
      <div className="mt-auto">
        <EdLink to={cv.url} external>
          {cv.handle} on Instagram ↗
        </EdLink>
      </div>
    </StudioPage>
  )
}

function Cipher() {
  return (
    <StudioPage studio={cipher}>
      <Kicker lines={['Photography & short-form video', `Since ${cipher.since}`]} />
      <h2 className="ed-chapter-title">{cipher.name}</h2>
      <p className="ed-hint">“{cipher.motto}”</p>
      <DropCap>{cipher.description}</DropCap>
      <div className="mt-auto flex flex-wrap gap-[0.4em]">
        <EdLink to={cipher.bookingUrl} external solid>
          Book the studio ↗
        </EdLink>
        <EdLink to={cipher.website} external>
          Website ↗
        </EdLink>
      </div>
    </StudioPage>
  )
}

function KindWords() {
  return (
    <Spread id="kind-words" label="Kind words" cols="minmax(0, 1fr) min(95cqh, 28%)">
      <Copy className="gap-[0.6em]">
        <Headline>
          Kind words for <em>Cipher 5tudios</em>
        </Headline>
        <ul className="grid gap-[0.6em]">
          {cipher.testimonials.map((t) => (
            <li key={t.by} className="border-t border-velvet-night/45 pt-[0.5em]">
              <blockquote className="ed-quote text-[1.2em]">“{t.quote}”</blockquote>
              <p className="ed-small mt-[0.3em]">{t.by}</p>
            </li>
          ))}
        </ul>
        <p className="ed-small">
          From{' '}
          <a className="underline" href={cipher.testimonialSource} target="_blank" rel="noopener noreferrer">
            cipher5tudios.com
          </a>
          . Studio bookings go through each studio; brand partnerships with Janella go through Michelle.
        </p>
        <div className="mt-auto">
          <EdLink to="/work-with-me#inquiry" solid>
            Start a brand inquiry →
          </EdLink>
        </div>
      </Copy>
      <Media>
        <Pic name="camera-2" list={['camera-2', 'camera']} />
      </Media>
    </Spread>
  )
}

export default function Beyond() {
  return (
    <Binder>
      <Cover key="cover" />
      <CensoredVisions key="censoredvisions" />
      <Cipher key="cipher" />
      <KindWords key="kind-words" />
    </Binder>
  )
}
