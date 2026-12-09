// Work with me: the brand-facing pages. Brands are named only for the sponsorships
// Michelle confirmed (videos.js `sponsor`); other tagged brands are never shown as
// partners. All brand contact goes to Michelle at Stride Talent.
import { useState } from 'react'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { chaptersWithPosts, videoById, visibleVideos } from '../content/videos.js'
import { caseStudies, formats, press, selectedWork, whyBrands } from '../content/work.js'
import { AnalyticsPanel, analyticsPreviewAllowed } from '../components/AnalyticsSection.jsx'
import { Binder } from '../components/Binder.jsx'
import { Block, DropCap, EdLink, Headline, IndexList, Kicker, More, Page, Photo, Shot, SlashLine, Title, VideoTile } from '../components/Editorial.jsx'
import { ArrowUpRight } from '../components/Editorial.jsx'
import { InquiryBuilder } from '../components/InquiryBuilder.jsx'
import { useVideoModal } from '../components/VideoModal.jsx'
import { useContent } from '../lib/content.jsx'
import { formatDate, platformLabel } from '../lib/embeds.js'

const pad = (n) => String(n).padStart(2, '0')
const kitLink = `/work-with-me?type=${encodeURIComponent('Media kit request')}#inquiry`

function Opening() {
  const { videos } = useContent()
  const withPosts = chaptersWithPosts(videos, site.privacy)
  return (
    <Page label="Work with me">
      <div className="grid flex-1 gap-[1.3em] @2xl:grid-cols-[11em_1fr]">
        <div className="flex flex-col justify-end gap-[1em]">
          <IndexList label="Formats" className="hidden @2xl:block" items={formats.map((f, i) => ({ key: f.title, label: f.title, sup: pad(i + 1) }))} />
        </div>
        <div className="flex min-w-0 flex-col gap-[0.9em]">
          <div className="flex items-start justify-between gap-[1em]">
            <div className="min-w-0">
              <Title as="h1" word="Work" script="with me" />
              <SlashLine label="Content pillars" className="mt-[0.7em]" items={chapters.map((c) => ({ key: c.id, label: c.title, to: withPosts.has(c.id) ? `/watch?chapter=${c.id}` : undefined }))} />
            </div>
            <More to={kitLink} className="hidden @lg:inline-flex">
              Media kit
            </More>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-[0.8em] @2xl:min-h-0 @2xl:grid-cols-[1fr_1.3fr_1fr]">
            <Shot fill assetId="ph-work-portrait" tone="gold" meta="Ready when you are / open for collabs" title={site.name} place={site.handle} />
            <div className="flex min-h-0 flex-col gap-[0.7em]">
              <Block as="p">Let’s make something people remember</Block>
              <div className="relative min-h-[6em] flex-1">
                <Photo assetId="ph-hero-couple" tone="night" className="h-full" />
              </div>
              <p className="ed-small @2xl:hidden">
                Partnerships are managed by {site.contact.name}, {site.contact.role}:{' '}
                <a className="underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </p>
            </div>
            <div className="hidden flex-col gap-[0.6em] @2xl:flex">
              <p className="ed-body">Story-led content about marriage, motherhood and family life, with a photographer’s eye and a lot of laughter.</p>
              <p className="ed-small">
                Partnerships are managed by {site.contact.name}, {site.contact.role}:{' '}
                <a className="underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </p>
              <div className="mt-auto flex flex-col gap-[0.5em]">
                <EdLink to="/work-with-me#inquiry" solid>
                  Start an inquiry →
                </EdLink>
                <EdLink to={kitLink}>Request the media kit</EdLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}

function Why() {
  return (
    <Page label="Why brands work with Janella">
      <div className="flex flex-wrap items-end justify-between gap-[0.6em]">
        <Headline>
          Four reasons, <em>one diary</em>
        </Headline>
        <p className="ed-hint">why brands work with her</p>
      </div>
      <ul className="mt-[0.9em] grid flex-1 gap-[0.9em] @md:grid-cols-2 @3xl:grid-cols-4">
        {whyBrands.map((w, i) => (
          <li key={w.title} className="flex flex-col gap-[0.4em] border-t border-velvet-night/45 pt-[0.5em]">
            <div className="flex items-baseline justify-between">
              <p className="ed-meta">({pad(i + 1)})</p>
              <span aria-hidden="true" className="ed-hint">
                {w.sticker}
              </span>
            </div>
            <h3 className={i % 2 ? 'ed-index-script' : 'ed-index-serif'}>{w.title}</h3>
            <p className="ed-small">{w.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-[0.9em] grid gap-[0.8em] @2xl:grid-cols-[1fr_auto] @2xl:items-end">
        <DropCap>
          Every chapter of her diary is a place a brand can step into: love and laughter, new motherhood, family stories across three generations
          and her creative eye.
        </DropCap>
        <EdLink to="/watch">See the posts →</EdLink>
      </div>
    </Page>
  )
}

const byNewest = (a, b) => b.date.localeCompare(a.date)

// Brand partnerships: only the posts Michelle confirmed as sponsored (videos.js
// `sponsor`, 9 Dec 2026), with the brands named from that data. Hosted ones play
// here; a sponsored post that shows her baby is listed by name, without the video.
function Partnerships() {
  const { videos } = useContent()
  const sponsored = videos.filter((v) => v.sponsor?.length)
  const hosted = visibleVideos(sponsored, site.privacy).filter((v) => v.file).sort(byNewest)
  const playedHere = new Set(hosted.map((v) => v.sponsor.join()))
  const listed = Object.values(
    sponsored
      .filter((v) => !v.file && !playedHere.has(v.sponsor.join()))
      .reduce((acc, v) => {
        const key = v.sponsor.join()
        acc[key] = acc[key] || { key, sponsor: v.sponsor, product: v.product, date: v.date, platforms: new Set() }
        acc[key].platforms.add(platformLabel(v.platform))
        return acc
      }, {}),
  )
  const brandLine = (v) => v.sponsor.join(' × ')
  return (
    <Page label="Brand partnerships">
      <div className="flex flex-1 flex-col gap-[0.9em]">
        <div className="flex flex-wrap items-end justify-between gap-[0.6em]">
          <Headline>
            Brand partnerships, <em>in real life</em>
          </Headline>
          <p className="ed-hint">sponsored posts</p>
        </div>
        <p className="ed-small max-w-[42em]">
          Each product turns up in a real moment of her day: back in the kitchen, a juice she can’t put down, an honest chat with her husband.
          Press play to watch them here.
        </p>
        <ul className="grid flex-1 grid-cols-2 gap-[0.8em] @2xl:grid-cols-4">
          {hosted.map((v) => (
            <li key={v.id} className="flex min-h-0 flex-col gap-[0.25em]">
              <VideoTile video={v} list={hosted} className="flex-1" />
              <p className="ed-index-serif !text-[0.95em]">{brandLine(v)}</p>
              <p className="ed-meta">Sponsored / {v.product}</p>
            </li>
          ))}
          {listed.map((c) => (
            <li key={c.key} className="ed-slot flex flex-col gap-[0.35em]">
              <p className="ed-meta">
                {[...c.platforms].join(' + ')} / {formatDate(c.date, { month: 'short', year: 'numeric' })}
              </p>
              <p className="ed-index-serif !text-[0.95em]">{brandLine(c)}</p>
              <p className="ed-meta">Sponsored / {c.product}</p>
              <p className="ed-small mt-auto">Not played on this site, for her family’s privacy. Ask {site.contact.name} for the campaign.</p>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}

function Formats() {
  return (
    <Page label="Formats and pillars">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-[0.4em]">
          <Block as="h2">Formats &amp; services</Block>
          <ol className="grid gap-x-[1em] @md:grid-cols-2">
            {formats.map((f, i) => (
              <li key={f.title} className="grid grid-cols-[1.7em_1fr] gap-[0.3em] border-t border-velvet-night/30 py-[0.3em]">
                <span className="ed-meta !text-[var(--accent)]">{pad(i + 1)}</span>
                <span>
                  <b className="text-[0.78em]">{f.title}</b>
                  <span className="ed-small block">{f.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-[0.4em]">
          <Block as="h2">Content pillars</Block>
          <ul className="grid">
            {chapters.map((c) => (
              <li key={c.id} className="border-t border-velvet-night/30 py-[0.3em]">
                <p className="flex items-baseline justify-between gap-[0.6em]">
                  <span className="ed-index-serif !text-[0.95em]">{c.title}</span>
                  <span className="ed-meta">Pillar {c.number}</span>
                </p>
                <p className="ed-meta mt-[0.15em] normal-case">{c.brandFit.join(' / ')}</p>
              </li>
            ))}
          </ul>
          <p className="ed-meta mt-auto normal-case">Brand fits are ideas for collaborations, not a list of past partners.</p>
        </div>
      </div>
    </Page>
  )
}

function Selected() {
  const { open } = useVideoModal()
  return (
    <Page label="Selected work">
      <div className="flex items-start justify-between gap-[1em]">
        <div>
          <Title word="Selected" script="work" className="mt-[0.4em]" />
        </div>
        <More to="/beyond-the-camera" className="hidden @lg:inline-flex">
          Her studios
        </More>
      </div>
      <ul className="mt-[0.9em] grid gap-[0.9em] @md:grid-cols-2 @3xl:grid-cols-4">
        {selectedWork.map((w) => {
          const v = w.videoId ? videoById(w.videoId) : null
          return (
            <li key={w.title} className="flex flex-col gap-[0.35em] border-t border-velvet-night/45 pt-[0.5em]">
              <p className="ed-meta">
                {w.by} / {w.year}
              </p>
              <h3 className="ed-index-serif">{w.title}</h3>
              <p className="ed-small">{w.what}</p>
              <div className="mt-auto flex flex-wrap gap-[0.4em] pt-[0.2em]">
                {v && (
                  <button type="button" className="ed-chip" onClick={(e) => open(v, [v], e.currentTarget)}>
                    Watch ▶
                  </button>
                )}
                <a className="ed-chip" href={w.url} target="_blank" rel="noopener noreferrer">
                  Post <ArrowUpRight />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          )
        })}
      </ul>
      <ul className="mt-auto grid gap-[0.7em] pt-[0.9em] @md:grid-cols-3">
        {[...caseStudies.map((c) => ({ key: `c${c.slot}`, kind: `Brand case study ${c.slot}`, note: c.note })), ...press.map((p) => ({ key: `p${p.slot}`, kind: 'Press', note: p.note }))].map((s) => (
          <li key={s.key} className="ed-slot">
            <p className="ed-meta">{s.kind}</p>
            <p className="ed-quote text-[0.85em]">{s.note}</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}

function Inquiry() {
  return (
    <Page id="inquiry" label="Brand inquiry">
      <div className="mb-[0.5em] flex flex-wrap items-end justify-between gap-[0.6em]">
        <div className="flex items-end gap-[0.8em]">
          <h2 className="ed-block !text-[1.6em]">Brand inquiry</h2>
          <p className="ed-hint">Dear Michelle…</p>
        </div>
        <Kicker lines={[`To: ${site.contact.name}, Stride Talent`, '/ it goes straight to her']} className="text-right" />
      </div>
      <InquiryBuilder />
    </Page>
  )
}

function MediaKitPage() {
  const [preview, setPreview] = useState(false)
  return (
    <Page id="media-kit" label="Media kit">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-[0.55em]">
          <Kicker lines={['Audience & analytics', '/ shared privately']} />
          <Headline>
            The numbers are shared <em>privately</em>, with brands who ask
          </Headline>
          <DropCap>
            Followers, reach, engagement, audience demographics and campaign results come in Janella’s media kit, verified and dated, from{' '}
            {site.contact.name} at Stride Talent.
          </DropCap>
          <div className="flex flex-wrap gap-[0.5em]">
            <EdLink to={kitLink} solid>
              Request the media kit
            </EdLink>
            <EdLink to={`mailto:${site.contact.email}`}>Email {site.contact.name}</EdLink>
          </div>
          {analyticsPreviewAllowed && (
            <div className="mt-[0.4em]">
              <button type="button" className="ed-chip" aria-pressed={preview} onClick={() => setPreview((p) => !p)}>
                Internal preview (local only): {preview ? 'hide' : 'show'} the analytics layout
              </button>
              {preview && (
                <div className="mt-[0.6em] text-[0.7em]">
                  <AnalyticsPanel />
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex min-h-[10em] flex-col">
          <Photo assetId="ph-work-portrait" tone="rose" className="min-h-[6em] flex-1" />
        </div>
      </div>
    </Page>
  )
}

export default function Work() {
  return (
    <Binder>
      <Opening key="opening" />
      <Why key="why" />
      <Partnerships key="partnerships" />
      <Formats key="formats" />
      <Selected key="selected" />
      <Inquiry key="inquiry" />
      <MediaKitPage key="media-kit" />
    </Binder>
  )
}
