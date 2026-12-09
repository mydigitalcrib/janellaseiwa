// Home: the first spread of the binder (Michelle's portfolio reference, 9 Dec 2026).
import { intro } from '../content/about.js'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { chaptersWithPosts } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { Block, DropCap, EdLink, Headline, IndexList, More, Page, Photo, Shot, Title, VideoTile } from '../components/Editorial.jsx'
import { useContent } from '../lib/content.jsx'

// Two of her sponsored videos on the cover, so brands see her work straight away
const COVER_VIDEOS = ['ig-back-in-the-kitchen', 'tt-cant-get-enough']

function Cover() {
  const { videos } = useContent()
  const cover = COVER_VIDEOS.map((id) => videos.find((v) => v.id === id)).filter(Boolean)
  const withPosts = chaptersWithPosts(videos, site.privacy)
  return (
    <Page label="The Janella Diaries">
      <div className="grid flex-1 gap-[1.3em] @2xl:grid-cols-[11em_1fr]">
        <div className="flex flex-col justify-end gap-[1em]">
          <IndexList
            label="Her chapters"
            className="hidden @2xl:block"
            items={chapters
              .filter((c) => withPosts.has(c.id))
              .map((c) => ({ key: c.id, label: c.title, to: `/watch?chapter=${c.id}` }))}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-[0.9em]">
          <div className="flex items-start justify-between gap-[1em]">
            <div className="min-w-0">
              <Title as="h1" word="Janella" script="Diaries" />
              <p className="ed-body mt-[0.6em] max-w-[34em]">
                Family, motherhood and lifestyle creator on Instagram and TikTok.
              </p>
            </div>
            <More to="/about" className="hidden @lg:inline-flex">
              Her story
            </More>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-[0.8em] @2xl:min-h-0 @2xl:grid-cols-[1fr_1.25fr_0.8fr_1fr]">
            <Shot fill assetId="ph-cover-profile" tone="rose" title="Janella Ihebuzor" place={site.handle} />
            <div className="flex min-h-0 flex-col gap-[0.6em]">
              <Block as="p" className="!text-[1.45em]">
                Wife, mum &amp; photographer
              </Block>
              <div className="relative min-h-[7em] flex-1">
                <Photo assetId="ph-hero-couple" tone="night" className="h-full" />
              </div>
            </div>
            {cover.map((v) => (
              <VideoTile key={v.id} video={v} list={cover} className="hidden @2xl:flex" />
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

function Intro() {
  return (
    <Page label="Meet Janella">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.4fr_1fr]">
        <div className="flex min-h-0 flex-col gap-[0.8em]">
          <Headline>
            Meet <em>Janella</em>
          </Headline>
          <div className="flex min-h-[6em] flex-1 gap-[0.7em]">
            <div className="relative flex-[1.5]">
              <Photo assetId="ph-about-couple" tone="night" className="h-full" />
            </div>
            <Photo assetId="ph-wedding" tone="ivory" className="h-full flex-1" />
          </div>
          <DropCap>
            {intro.lead} {intro.body[0]}
          </DropCap>
        </div>
        <div className="flex min-h-[12em] flex-col">
          <Photo assetId="ph-about-portrait" tone="gold" className="min-h-[6em] flex-1" />
          <div className="mt-[0.8em] flex flex-wrap gap-[0.5em]">
            <EdLink to="/about" solid>
              About her
            </EdLink>
            <EdLink to="/work-with-me">Work with me</EdLink>
          </div>
        </div>
      </div>
    </Page>
  )
}

export default function Home() {
  return (
    <Binder>
      <Cover key="cover" />
      <Intro key="intro" />
    </Binder>
  )
}
