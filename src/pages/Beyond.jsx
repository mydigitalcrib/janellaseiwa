// Beyond the camera: Janella's two studios (src/content/studios.js). Studio
// bookings go to each studio's own page; brand partnerships go to Michelle.
import { useState } from 'react'
import { studios } from '../content/studios.js'
import { videoById } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { ArrowUpRight, Block, DropCap, EdLink, Headline, IndexList, Kicker, Page, Photo, Shot, SlashLine, Title, hasPhoto } from '../components/Editorial.jsx'
import { useVideoModal } from '../components/VideoModal.jsx'

const pad = (n) => String(n).padStart(2, '0')
const [cv, cipher] = studios

function Cover() {
  const [safelight, setSafelight] = useState(false)
  return (
    <Page label="Beyond the camera" className={safelight ? 'is-safelight' : ''}>
      <div className="grid flex-1 gap-[1.3em] @2xl:grid-cols-[11em_1fr]">
        <div className="flex flex-col justify-end gap-[1em]">
          <nav aria-label="Her studios" className="hidden @2xl:block">
            <IndexList items={studios.map((s) => ({ key: s.id, label: s.name, sup: s.since, to: `/beyond-the-camera#${s.id}` }))} />
          </nav>
        </div>
        <div className="flex min-w-0 flex-col gap-[0.9em]">
          <div className="flex items-start justify-between gap-[1em]">
            <div className="min-w-0">
              <Title as="h1" word="Beyond" script="the camera" />
              <SlashLine className="mt-[0.7em]" items={[...cv.services, ...cipher.services.slice(0, 2)].map((s) => ({ key: s, label: s }))} />
            </div>
            <button type="button" role="switch" aria-checked={safelight} onClick={() => setSafelight((s) => !s)} className="ed-chip shrink-0" title="A darkroom joke: the safelight tints the page red">
              {safelight ? '● Safelight on' : '○ Safelight'}
            </button>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-[0.8em] @2xl:min-h-0 @2xl:grid-cols-[1.25fr_1fr_1fr]">
            <div className="flex min-h-0 flex-col gap-[0.7em]">
              <Block as="p">The other side of the lens</Block>
              <DropCap>
                Janella is just as at home behind the camera as in front of it. She founded two creative studios: CensoredVisions for editorial
                photography and creative direction, and Cipher 5tudios for photography and short-form films.
              </DropCap>
            </div>
            {hasPhoto('ph-studio-censoredvisions') ? (
              <Shot fill assetId="ph-studio-censoredvisions" tone="night" meta={`Studio 01 / ${cv.kind}`} title={cv.name} place={`Since ${cv.since}`} />
            ) : (
              <StudioCard studio={cv} number="01" kind={cv.kind} />
            )}
            {hasPhoto('ph-studio-cipher') ? (
              <Shot fill className="hidden @2xl:flex" assetId="ph-studio-cipher" tone="gold" meta="Studio 02 / photo & video" title={cipher.name} place={`Since ${cipher.since}`} />
            ) : (
              <StudioCard studio={cipher} number="02" kind="Photography & short-form video" className="hidden @2xl:flex" />
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}

// Until the studios' photos are cleared: a plain card with the studio's facts
function StudioCard({ studio, number, kind, className = '' }) {
  return (
    <a href={`#${studio.id}`} className={`flex flex-col justify-between gap-[0.6em] border border-velvet-night/45 p-[0.8em] transition-colors hover:bg-velvet-night/5 ${className}`}>
      <span className="ed-meta">Studio {number}</span>
      <span className="flex flex-col gap-[0.3em]">
        <span className="ed-index-serif">{studio.name}</span>
        <span className="ed-small">{kind}</span>
        <span className="ed-meta">Since {studio.since} · see the projects ↓</span>
      </span>
    </a>
  )
}

function ContactSheet({ studio }) {
  const [pick, setPick] = useState(0)
  const tones = ['night', 'rose', 'gold', 'sage', 'ivory', 'night']
  const project = studio.projects[pick % studio.projects.length]
  return (
    <div className="ed-sheet">
      <div className="flex items-baseline justify-between gap-[0.6em]">
        <p className="ed-label !mb-0">Contact sheet</p>
        <p className="ed-meta">Frame {pad(pick + 1)}</p>
      </div>
      <ul className="mt-[0.4em] grid grid-cols-3 gap-[0.3em]" aria-label={`${studio.name} frames`}>
        {tones.map((tone, i) => (
          <li key={i}>
            <button type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className="ed-frame">
              <Photo assetId={`ph-studio-${studio.id}`} tone={tone} label={false} className="aspect-square" />
              <span className="ed-frame-no" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <span className="sr-only">Frame {i + 1} (placeholder)</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="ed-small mt-[0.4em]" aria-live="polite">
        <b>{project.title}</b> · {project.year} · {project.note}
      </p>
      <p className="ed-meta mt-[0.2em]">Frames are placeholders until the studio’s photos are cleared</p>
    </div>
  )
}

function Projects({ studio }) {
  const { open } = useVideoModal()
  return (
    <ul className="grid">
      {studio.projects.map((p) => {
        const v = p.videoId ? videoById(p.videoId) : null
        return (
          <li key={p.title} className="flex items-center justify-between gap-[0.6em] border-t border-velvet-night/30 py-[0.35em]">
            <span className="min-w-0">
              <b className="text-[0.8em]">{p.title}</b>
              <span className="ed-meta block">
                {p.year} / {p.note}
              </span>
            </span>
            {v ? (
              <button type="button" className="ed-chip shrink-0" onClick={(e) => open(v, [v], e.currentTarget)}>
                Watch ▶
              </button>
            ) : (
              <a className="ed-chip shrink-0" href={p.url} target="_blank" rel="noopener noreferrer">
                Post <ArrowUpRight />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function CensoredVisions() {
  return (
    <Page id={cv.id} label={cv.name}>
      <div className={`grid flex-1 gap-[1.3em] ${hasPhoto(`ph-studio-${cv.id}`) ? '@2xl:grid-cols-[1.15fr_1fr_0.9fr]' : '@2xl:grid-cols-[1.15fr_1fr]'}`}>
        <div className="flex flex-col gap-[0.55em]">
          <Kicker lines={[`Studio 01 / ${cv.kind}`, `/ since ${cv.since}`]} />
          <h2 className="ed-chapter-title">{cv.name}</h2>
          <SlashLine items={cv.services.map((s) => ({ key: s, label: s }))} />
          <DropCap>{cv.description}</DropCap>
          <div className="mt-auto">
            <EdLink to={cv.url} external>
              {cv.handle} on Instagram ↗
            </EdLink>
          </div>
        </div>
        <div className="flex flex-col gap-[0.4em]">
          <p className="ed-label">Projects</p>
          <Projects studio={cv} />
        </div>
        {hasPhoto(`ph-studio-${cv.id}`) && <ContactSheet studio={cv} />}
      </div>
    </Page>
  )
}

function Cipher() {
  return (
    <Page id={cipher.id} label={cipher.name}>
      <div className={`grid flex-1 gap-[1.3em] ${hasPhoto(`ph-studio-${cipher.id}`) ? '@2xl:grid-cols-[1.15fr_1fr_0.9fr]' : '@2xl:grid-cols-[1.15fr_1fr]'}`}>
        <div className="flex flex-col gap-[0.55em]">
          <Kicker lines={[`Studio 02 / photography & short-form video`, `/ since ${cipher.since}`]} />
          <h2 className="ed-chapter-title">{cipher.name}</h2>
          <p className="ed-hint">“{cipher.motto}”</p>
          <DropCap>{cipher.description}</DropCap>
          <p className="ed-meta">For: {cipher.occasions.join(' / ')}</p>
          <div className="mt-auto flex flex-wrap gap-[0.4em]">
            <EdLink to={cipher.bookingUrl} external solid>
              Book the studio ↗
            </EdLink>
            <EdLink to={cipher.website} external>
              Website ↗
            </EdLink>
          </div>
        </div>
        <div className="flex flex-col gap-[0.4em]">
          <p className="ed-label">Projects</p>
          <Projects studio={cipher} />
          <SlashLine className="mt-auto pt-[0.4em]" items={cipher.services.map((s) => ({ key: s, label: s }))} />
        </div>
        {hasPhoto(`ph-studio-${cipher.id}`) && <ContactSheet studio={cipher} />}
      </div>
    </Page>
  )
}

function KindWords() {
  return (
    <Page label="Kind words">
      <div className={`grid flex-1 gap-[1.4em] ${hasPhoto('ph-studio-cipher') ? '@2xl:grid-cols-[1.3fr_1fr]' : ''}`}>
        <div className="flex flex-col gap-[0.6em]">
          <Headline>
            Kind words for <em>Cipher 5tudios</em>
          </Headline>
          <ul className="grid gap-[0.6em]">
            {cipher.testimonials.map((t) => (
              <li key={t.by} className="border-t border-velvet-night/45 pt-[0.5em]">
                <blockquote className="ed-quote text-[1.2em]">“{t.quote}”</blockquote>
                <p className="ed-meta mt-[0.3em]">— {t.by}</p>
              </li>
            ))}
          </ul>
          <p className="ed-meta normal-case">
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
        </div>
        {hasPhoto('ph-studio-cipher') && (
          <div className="flex min-h-[10em] flex-col">
            <Photo assetId="ph-studio-cipher" tone="sage" className="min-h-[6em] flex-1" />
          </div>
        )}
      </div>
    </Page>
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
