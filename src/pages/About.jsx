// About Janella: three spreads. Facts only from her public profiles and posts
// (docs/RESEARCH-AUDIT.md lists the post behind each quote).
import { useState } from 'react'
import { creative, growth, intro, motherhood, relationships, roles, timeline, values } from '../content/about.js'
import { album } from '../content/photos.js'
import { videoById } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { Block, Copy, DropCap, EdLink, Headline, IndexList, Media, Page, SlashLine, Spread, Title } from '../components/Editorial.jsx'
import { Pic, PhotoStrip, Prints, PhotoImg } from '../components/Photos.jsx'
import { usePhotoViewer } from '../components/PhotoViewer.jsx'
import { useVideoModal } from '../components/VideoModal.jsx'
import { mediaUrl } from '../content/videos.js'

// One photo for each thing she is: pointing at a word opens its photo, and back
const ROLE_PHOTOS = { Wife: 'lift', 'New mum': 'braids', Daughter: 'hug', Photographer: 'camera-2', 'Studio founder': 'sofa' }

function Opening() {
  const [at, setAt] = useState(0)
  return (
    <Spread label="About Janella" cols="minmax(0, 1fr) 62%">
      <Copy className="gap-[0.6em]">
        <Title as="h1" word="About" script="Janella" />
        <SlashLine items={values.map((v) => ({ key: v.title, label: v.title }))} />
        <IndexList
          label="Who she is"
          className="mt-auto"
          items={roles.map((r, i) => ({ key: r, label: r, onClick: () => setAt(i), onPoint: () => setAt(i), pressed: at === i }))}
        />
      </Copy>
      <Media>
        <PhotoStrip label="Who she is, in photos" active={at} onActive={setAt} items={roles.map((r) => ({ key: r, photo: ROLE_PHOTOS[r], caption: r }))} />
      </Media>
    </Spread>
  )
}

function Story() {
  return (
    <Spread label="Her story" cols="minmax(0, 1fr) min(215cqh, 50%)">
      <Copy>
        <Headline>
          Married in 2024, <em>a mum</em> since 2026
        </Headline>
        <DropCap className="mt-[0.7em] max-w-[52em] !text-[0.8em]">{intro.bio}</DropCap>
        <div className="mt-auto flex flex-wrap gap-[0.5em] pt-[0.8em]">
          <EdLink to="/watch" solid>
            Watch her posts →
          </EdLink>
          <EdLink to="/work-with-me">Work with her</EdLink>
        </div>
      </Copy>
      <Media>
        <PhotoStrip items={[{ photo: 'veil' }, { photo: 'cake' }, { photo: 'morning' }]} start={1} label="Her wedding day" />
      </Media>
    </Spread>
  )
}

// Entries with something to show: her photo or her studios' own post, opened from the entry
const TIMELINE_MEDIA = {
  CensoredVisions: { video: 'cv-launch-film' },
  Married: { photo: 'cake', list: ['cake', 'veil', 'hug', 'morning'] },
  'Cipher 5tudios’ first year': { video: 'cipher-first-year' },
}

function Moment({ entry }) {
  const media = TIMELINE_MEDIA[entry.title]
  const { open: openPhoto } = usePhotoViewer()
  const { open: openVideo } = useVideoModal()
  const video = media?.video && videoById(media.video)
  const text = (
    <>
      <span className="ed-meta block !text-[0.6em] !text-[var(--accent)]">{entry.when}</span>
      <span className="ed-index-serif mt-[0.15em] block">{entry.title}</span>
      <span className="ed-small mt-[0.25em] block">{entry.text}</span>
    </>
  )
  if (!media) return <li className="moment">{text}</li>
  return (
    <li>
      <button
        type="button"
        className="moment has-media"
        onClick={(e) => (video ? openVideo(video, [video], e.currentTarget) : openPhoto(media.photo, media.list, e.currentTarget.querySelector('.moment-pic')))}
      >
        <span className="min-w-0">{text}</span>
        <span className="moment-pic">
          {video ? <img src={mediaUrl(video.poster)} alt="" draggable="false" style={{ objectPosition: video.focus }} /> : <PhotoImg name={media.photo} sizes="8vw" />}
          {video && (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </span>
        <span className="sr-only">{video ? `(watch “${video.title}”)` : '(see the photos)'}</span>
      </button>
    </li>
  )
}

function Timeline() {
  return (
    <Page id="timeline" label="Timeline">
      <Title word="Diary" script="timeline" className="!text-[2.3em]" />
      <ol className="mt-[0.6em] grid flex-1 gap-x-[1.4em] gap-y-[0.5em] @md:grid-cols-2 @2xl:grid-cols-3">
        {timeline.map((t) => (
          <Moment key={t.title} entry={t} />
        ))}
      </ol>
    </Page>
  )
}

function Together() {
  return (
    <Spread id="together" label="Doing life together" cols="min(95cqh, 26%) minmax(0, 1fr)">
      <Media>
        <Pic name="selfie" list={['selfie', 'church', 'lift', 'cake']} />
      </Media>
      <Copy>
        <div className="grid flex-1 gap-[1.6em] @2xl:grid-cols-[1.1fr_1fr]">
          <section className="flex flex-col gap-[0.6em]" aria-labelledby="about-together">
            <Title word="Life" script="together" id="about-together" className="!text-[2.6em]" />
            <p className="ed-body">{relationships.text}</p>
            <blockquote className="ed-quote text-[1.05em]">“{relationships.quote}”</blockquote>
          </section>
          <section className="flex flex-col gap-[0.6em]" aria-labelledby="about-mum">
            <Block id="about-mum">{motherhood.title}</Block>
            <p className="ed-body">{motherhood.text}</p>
            <blockquote className="ed-quote text-[1.05em]">“{motherhood.quote}”</blockquote>
          </section>
        </div>
      </Copy>
    </Spread>
  )
}

function Creative() {
  return (
    <Spread label="Also a photographer" cols="minmax(0, 1fr) min(150cqh, 44%)">
      <Copy className="gap-[0.6em]">
        <Headline>
          Also a <em>photographer</em>
        </Headline>
        <DropCap>{creative.text}</DropCap>
        <div>
          <EdLink to="/beyond-the-camera" solid>
            Beyond the camera →
          </EdLink>
        </div>
        <div className="mt-auto border-t border-velvet-night/45 pt-[0.6em]">
          <h3 className="ed-index-serif">{growth.title}</h3>
          <p className="ed-small mt-[0.3em]">{growth.text}</p>
          <blockquote className="ed-quote mt-[0.4em] text-[1em]">“{growth.quote}”</blockquote>
        </div>
      </Copy>
      <Media>
        <PhotoStrip items={[{ photo: 'camera' }, { photo: 'camera-2' }]} label="Janella at work" />
      </Media>
    </Spread>
  )
}

function Album() {
  const [round, setRound] = useState(0)
  return (
    <Page id="album" label="Photo album" className="is-album">
      <div className="album-head">
        <Title word="Loose" script="prints" className="!text-[2.1em]" />
        <button type="button" className="ed-more album-shuffle" onClick={() => setRound((r) => r + 1)}>
          Shuffle
        </button>
      </div>
      <Prints names={album} round={round} />
    </Page>
  )
}

export default function About() {
  return (
    <Binder>
      <Opening key="opening" />
      <Story key="story" />
      <Timeline key="timeline" />
      <Together key="together" />
      <Creative key="creative" />
      <Album key="album" />
    </Binder>
  )
}
