// Home: the first spread of the binder (Michelle's portfolio reference, 9 Dec 2026).
import { useState } from 'react'
import { intro } from '../content/about.js'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { chaptersWithPosts, videoById } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { Block, Copy, DropCap, EdLink, Headline, IndexList, Media, Spread, Title } from '../components/Editorial.jsx'
import { PhotoStrip } from '../components/Photos.jsx'
import { useContent } from '../lib/content.jsx'

// Her photos, and two of her sponsored videos so brands see her work straight away
// (Michelle, 9 Dec 2026: her profile photo is on the cover too)
const COVER = [
  { photo: 'diner', caption: site.name },
  { photo: 'church', chapter: 'love-and-laughter' },
  { video: videoById('ig-back-in-the-kitchen'), note: 'Sponsored', chapter: 'family-stories' },
  { photo: 'camera', chapter: 'creativity' },
  { video: videoById('tt-cant-get-enough'), note: 'Sponsored' },
  { photo: 'look-up' },
]

function Cover() {
  const { videos } = useContent()
  const withPosts = chaptersWithPosts(videos, site.privacy)
  const [point, setPoint] = useState(null) // the panel a chapter in the list points at
  return (
    <Spread label="The Janella Diaries" cols="minmax(0, 1fr) 63%">
      <Copy className="gap-[0.45em]">
        <Title as="h1" word="Janella" script="Diaries" />
        <Block as="p" className="!text-[1.55em]">
          Digital creator &amp; storyteller
        </Block>
        <p className="ed-body mb-[0.2em]">Family, motherhood and lifestyle creator on Instagram and TikTok.</p>
        <IndexList
          label="Her chapters"
          className="mt-auto"
          items={chapters
            .filter((c) => withPosts.has(c.id))
            .map((c) => ({
              key: c.id,
              label: c.title,
              to: `/watch?chapter=${c.id}`,
              onPoint: () => setPoint(COVER.findIndex((i) => i.chapter === c.id)),
            }))}
        />
      </Copy>
      <Media>
        <PhotoStrip items={COVER} label="Janella in pictures" active={point ?? undefined} onActive={() => setPoint(null)} riffle={point === null} />
      </Media>
    </Spread>
  )
}

function Intro() {
  return (
    <Spread label="Meet Janella" cols="min(215cqh, 50%) minmax(0, 1fr)">
      <Media>
        <PhotoStrip items={[{ photo: 'garden' }, { photo: 'magenta' }, { photo: 'headshot' }]} start={1} label="Portraits of Janella" />
      </Media>
      <Copy>
        <Headline>
          Meet <em>Janella</em>
        </Headline>
        <DropCap className="mt-[0.7em] max-w-[52em] !text-[0.8em]">{intro.bio}</DropCap>
        <div className="mt-auto flex flex-wrap gap-[0.5em] pt-[0.8em]">
          <EdLink to="/about" solid>
            About her
          </EdLink>
          <EdLink to="/work-with-me">Work with me</EdLink>
        </div>
      </Copy>
    </Spread>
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
