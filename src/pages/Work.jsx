// Work with me: the brand-facing pages. Brands are named only for the sponsorships
// Michelle confirmed (videos.js `sponsor`); other tagged brands are never shown as
// partners. All brand contact goes to Michelle at Stride Talent.
import { useState } from 'react'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { chaptersWithPosts, videoById, visibleVideos } from '../content/videos.js'
import { credits, formats, selectedWork, whyBrands } from '../content/work.js'
import { Binder } from '../components/Binder.jsx'
import { ArrowUpRight, Block, Copy, EdLink, Headline, Media, More, Page, SlashLine, Spread, Title, VideoTile } from '../components/Editorial.jsx'
import { InquiryBuilder } from '../components/InquiryBuilder.jsx'
import { StatAudience, StatTotals, StatsDate } from '../components/InstagramStats.jsx'
import { Pic, PhotoStrip } from '../components/Photos.jsx'
import { useContent } from '../lib/content.jsx'
import { formatDate, platformLabel } from '../lib/embeds.js'
import { Link } from '../lib/router.jsx'

const kitLink = `/work-with-me?type=${encodeURIComponent('Media kit request')}#inquiry`

// A format opens the inquiry with that format already picked
const formatLink = (f) => `/work-with-me?type=${encodeURIComponent(f.type)}#inquiry`

function Opening() {
  const { videos } = useContent()
  const withPosts = chaptersWithPosts(videos, site.privacy)
  return (
    <Spread label="Work with me" cols="minmax(0, 1fr) min(250cqh, 58%)">
      <Copy className="gap-[0.7em]">
        <Title as="h1" word="Work" script="with me" />
        <SlashLine label="Content pillars" items={chapters.map((c) => ({ key: c.id, label: c.title, to: withPosts.has(c.id) ? `/watch?chapter=${c.id}` : undefined }))} />
        <p className="ed-body max-w-[34em]">Reels and TikToks about marriage, motherhood and family life, from a creator who also runs a photography studio.</p>
        <p className="ed-small">
          Partnerships are managed by {site.contact.name}, {site.contact.role}:{' '}
          <a className="underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>
        </p>
        <div className="mt-auto flex flex-wrap gap-[0.5em]">
          <EdLink to="/work-with-me#inquiry" solid>
            Start an inquiry →
          </EdLink>
          <EdLink to={kitLink}>Request the media kit</EdLink>
        </div>
      </Copy>
      <Media>
        <PhotoStrip
          label="Janella, and two of her sponsored videos"
          items={[
            { photo: 'sofa', caption: site.name },
            { video: videoById('ig-tough-pills'), note: 'Sponsored' },
            { photo: 'selfie' },
            { video: videoById('tt-cant-get-enough'), note: 'Sponsored' },
          ]}
        />
      </Media>
    </Spread>
  )
}

// Each reason has its photo: pointing at a reason (or pressing it) shows it
const REASON_PHOTOS = ['camera', 'look-up', 'selfie', 'morning']

function Why() {
  const [at, setAt] = useState(0)
  return (
    <Spread label="Why brands love working with her" cols="min(100cqh, 28%) minmax(0, 1fr)" className="is-why">
      <Media>
        <div className="stage">
          {REASON_PHOTOS.map((name, i) => (
            <Pic key={name} name={name} list={REASON_PHOTOS} className={at === i ? 'is-on' : ''} />
          ))}
        </div>
      </Media>
      <Copy>
        <Headline>
          Why brands love <em>working with her</em>
        </Headline>
        <ul className="reasons">
          {whyBrands.map((w, i) => (
            <li key={w.title} data-active={at === i || undefined} onPointerEnter={() => setAt(i)}>
              <button type="button" aria-pressed={at === i} onClick={() => setAt(i)} onFocus={() => setAt(i)}>
                <span className="ed-index-serif text-[1.25em]">{w.title}</span>
              </button>
              <p className="ed-body">{w.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-[0.8em] pt-[0.7em]">
          <p className="ed-small">All partnerships go through {site.contact.name} at Stride Talent.</p>
          <EdLink to="/watch">See the posts →</EdLink>
        </div>
      </Copy>
    </Spread>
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
    <Page id="partnerships" label="Brand partnerships">
      <div className="grid flex-1 gap-[1.1em] @2xl:grid-cols-[11em_1fr]">
        <div className="flex flex-col gap-[0.7em]">
          <Headline>
            Brand <em>partnerships</em>
          </Headline>
          <p className="ed-small max-w-[42em]">Her recent sponsored posts. Press play to watch them here.</p>
        </div>
        <ul className="grid grid-cols-2 gap-[0.8em] @2xl:min-h-0 @2xl:grid-cols-4">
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
            {formats.map((f) => (
              <li key={f.title} className="border-t border-velvet-night/30">
                <Link to={formatLink(f)} className="ed-row">
                  <span>
                    <b className="text-[0.78em]">{f.title}</b>
                    <span className="ed-small block">{f.text}</span>
                  </span>
                  <ArrowUpRight />
                  <span className="sr-only"> (start an inquiry with this format)</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-[0.4em]">
          <Block as="h2">Content pillars</Block>
          <ul className="grid">
            {chapters.map((c) => (
              <li key={c.id} className="border-t border-velvet-night/30 py-[0.3em]">
                <p className="ed-index-serif !text-[0.95em]">{c.title}</p>
                <p className="ed-meta mt-[0.15em] normal-case">{c.brandFit.join(' / ')}</p>
              </li>
            ))}
          </ul>
          <p className="ed-meta mt-auto normal-case">The brands under each pillar are ideas for collaborations. They aren’t past partners.</p>
        </div>
      </div>
    </Page>
  )
}

const work = selectedWork.map((w) => videoById(w.videoId)).filter(Boolean)
const photoWork = work.filter((v) => !v.file)
const videoWork = work.filter((v) => v.file)

// Selected work: the photo shoots on one page, the videos on the next (Janella's
// selection, 16 Dec 2026). The viewer's arrows go through both.
function Selected({ script, items, cols, id, children }) {
  return (
    <Page id={id} label={`Selected ${script}`}>
      {/* the title sits beside the pictures, so they get the full height of the page */}
      <div className="grid flex-1 gap-[1.1em] @2xl:grid-cols-[9.5em_1fr]">
        <div className="flex flex-wrap items-end justify-between gap-[0.8em] @2xl:flex-col @2xl:items-start">
          <Title word="Selected" script={script} className="mt-[0.2em] @2xl:!text-[2.1em]" />
          {children}
        </div>
        <ul className={`grid grid-cols-2 gap-[0.8em] @2xl:min-h-0 ${cols}`}>
          {items.map((v) => (
            <li key={v.id} className="flex min-h-0 flex-col">
              <VideoTile video={v} list={work} className="flex-1" artClass="min-h-[8em]" />
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}

function SelectedPhotos() {
  return (
    <Selected id="selected" script="photos" items={photoWork} cols="@2xl:grid-cols-4">
      <More to="/beyond-the-camera" className="hidden @lg:inline-flex">
        Her studios
      </More>
    </Selected>
  )
}

function SelectedVideos() {
  return (
    <Selected script="videos" items={videoWork} cols="@2xl:grid-cols-5 @2xl:[&_figcaption]:min-h-[3.9em] @2xl:[&_figcaption]:content-start">
      <p className="ed-meta max-w-[24em]">
        Also credited:{' '}
        {credits.map((c, i) => (
          <span key={c.title}>
            {i > 0 && ' · '}
            <a className="underline decoration-1 underline-offset-2" href={c.url} target="_blank" rel="noopener noreferrer">
              {c.title} ({c.by}, {c.year})<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </span>
        ))}
      </p>
    </Selected>
  )
}

function Inquiry() {
  return (
    <Page id="inquiry" label="Brand inquiry">
      <h2 className="sr-only">Brand inquiry</h2>
      <InquiryBuilder />
    </Page>
  )
}

function MediaKitPage() {
  return (
    <Page id="media-kit" label="Audience numbers">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col gap-[0.6em]">
          <Headline>
            Audience <em>numbers</em>
          </Headline>
          <StatsDate />
          <StatTotals className="my-auto" />
          <div className="flex flex-wrap gap-[0.5em]">
            <EdLink to={kitLink} solid>
              Request the media kit
            </EdLink>
            <EdLink to={`mailto:${site.contact.email}`}>Email {site.contact.name}</EdLink>
          </div>
        </div>
        <StatAudience />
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
      <SelectedPhotos key="selected-photos" />
      <SelectedVideos key="selected-videos" />
      <Inquiry key="inquiry" />
      <MediaKitPage key="media-kit" />
    </Binder>
  )
}
