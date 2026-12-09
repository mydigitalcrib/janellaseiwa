// About Janella: three spreads. Facts only from her public profiles and posts
// (docs/RESEARCH-AUDIT.md); each quote links to its post.
import { creative, growth, intro, motherhood, relationships, roles, timeline, values } from '../content/about.js'
import { site } from '../content/site.js'
import { Binder } from '../components/Binder.jsx'
import { Block, DropCap, EdLink, Headline, IndexList, Kicker, More, Page, Photo, Shot, SlashLine, Source, Title, hasPhoto } from '../components/Editorial.jsx'

const pad = (n) => String(n).padStart(2, '0')

function Opening() {
  return (
    <Page label="About Janella">
      <div className="grid flex-1 gap-[1.3em] @2xl:grid-cols-[10.5em_1fr]">
        <div className="flex flex-col justify-end gap-[1em]">
          <IndexList label="Who she is" className="hidden @2xl:block" items={roles.map((r, i) => ({ key: r, label: r, sup: pad(i + 1) }))} />
        </div>
        <div className="flex min-w-0 flex-col gap-[0.9em]">
          <div className="flex items-start justify-between gap-[1em]">
            <div className="min-w-0">
              <Title as="h1" word="About" script="Janella" />
              <SlashLine className="mt-[0.7em]" items={values.map((v) => ({ key: v.title, label: v.title }))} />
            </div>
            <More to="/watch" className="hidden @lg:inline-flex">
              Her posts
            </More>
          </div>
          <div
            className={`grid flex-1 grid-cols-2 gap-[0.8em] @2xl:min-h-0 ${hasPhoto('ph-about-camera') ? '@2xl:grid-cols-[1.05fr_1.3fr_1fr]' : '@2xl:grid-cols-[1fr_1.4fr]'}`}
          >
            <Shot fill assetId="ph-about-portrait" tone="rose" meta="Portrait / storyteller" title={site.name} place={site.handle} />
            <div className="flex min-h-0 flex-col gap-[0.7em]">
              <Block as="p">The girl behind the diary</Block>
              <div className="relative min-h-[6em] flex-1">
                <Photo assetId="ph-about-couple" tone="night" className="h-full" />
              </div>
            </div>
            <Shot fill className="hidden @2xl:flex" assetId="ph-about-camera" tone="sage" meta="Founder ×2 / photographer" title="CensoredVisions · Cipher 5tudios" />
          </div>
        </div>
      </div>
    </Page>
  )
}

function Story() {
  return (
    <Page label="Her story">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.4fr_1fr]">
        <div className="flex min-h-0 flex-col gap-[0.8em]">
          <Headline>
            Marriage with a wink, <em>motherhood</em> without the filter, <em>family</em> with heart
          </Headline>
          <div className="flex min-h-[6em] flex-1 gap-[0.7em]">
            <div className="relative flex-[1.5]">
              <Photo assetId="ph-hero-couple" tone="night" className="h-full" label={false} />
              <p className="ed-overlay">
                Doing life together
                <br />
                Love &amp; laughter
              </p>
            </div>
            <Photo assetId="ph-about-motherhood" tone="rose" className="h-full flex-1" />
          </div>
          <DropCap>{intro.body.join(' ')}</DropCap>
        </div>
        <div className="flex min-h-[12em] flex-col">
          <Photo assetId="ph-hero-portrait" tone="gold" className="min-h-[6em] flex-1" />
          <div className="mt-[0.8em] flex flex-wrap gap-[0.5em]">
            <EdLink to="/watch" solid>
              Watch her posts →
            </EdLink>
            <EdLink to="/work-with-me">Work with her</EdLink>
          </div>
        </div>
      </div>
    </Page>
  )
}

function Timeline() {
  return (
    <Page label="Timeline">
      <div className="flex items-start justify-between gap-[1em]">
        <div>
          <Title word="Diary" script="timeline" className="mt-[0.3em] !text-[2.5em]" />
        </div>
        <p className="ed-hint hidden max-w-[12em] text-right @lg:block">a few pages she has already written</p>
      </div>
      <ol className="mt-[0.6em] grid flex-1 gap-x-[1.2em] gap-y-[0.6em] @md:grid-cols-2 @2xl:grid-cols-3">
        {timeline.map((t, i) => (
          <li key={t.title} className="flex flex-col gap-[0.2em] border-t border-velvet-night/45 pt-[0.4em]">
            <p className="ed-meta !text-[0.6em] !text-[var(--accent)]">
              ({pad(i + 1)}) {t.when}
            </p>
            <h3 className={i % 2 ? 'ed-index-script' : 'ed-index-serif'}>{t.title}</h3>
            <p className="ed-small">{t.text}</p>
            <Source href={t.source} />
          </li>
        ))}
      </ol>
    </Page>
  )
}

function Values() {
  return (
    <Page label="What she stands for">
      <Headline>
        What she <em>stands for</em>, in her own words
      </Headline>
      <ul className="mt-[1em] grid flex-1 gap-x-[1em] gap-y-[1em] @md:grid-cols-2 @2xl:grid-cols-5">
        {values.map((v, i) => (
          <li key={v.title} className="flex flex-col gap-[0.4em] border-t border-velvet-night/45 pt-[0.5em]">
            <p className="ed-meta">({pad(i + 1)})</p>
            <h3 className={i % 2 ? 'ed-index-script' : 'ed-index-serif'}>{v.title}</h3>
            <blockquote className="ed-quote text-[0.95em]">“{v.quote}”</blockquote>
            <p className="ed-small">{v.text}</p>
            <div className="mt-auto">
              <Source href={v.source} />
            </div>
          </li>
        ))}
      </ul>
    </Page>
  )
}

function Together() {
  return (
    <Page label="Doing life together">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1fr_1fr]">
        <section className="grid gap-[0.9em] @md:grid-cols-[1fr_9em]" aria-labelledby="about-together">
          <div className="flex flex-col gap-[0.6em]">
            <Kicker lines={['Love & laughter', '/ her husband, her co-star']} />
            <Title word="Life" script="together" id="about-together" />
            <p className="ed-body">{relationships.text}</p>
            <blockquote className="ed-quote text-[1.05em]">“{relationships.quote}”</blockquote>
            <Source href={relationships.source} />
          </div>
          <Photo assetId="ph-about-couple" tone="night" className="aspect-[4/5] @md:aspect-auto @md:h-full" />
        </section>
        <section className={`grid gap-[0.9em] ${hasPhoto('ph-about-motherhood') ? '@md:grid-cols-[9em_1fr]' : ''}`} aria-labelledby="about-mum">
          <Photo assetId="ph-about-motherhood" tone="rose" className="aspect-[4/5] @md:aspect-auto @md:h-full" />
          <div className="flex flex-col gap-[0.6em]">
            <Block id="about-mum">{motherhood.title}</Block>
            <p className="ed-body">{motherhood.text}</p>
            <blockquote className="ed-quote text-[1.05em]">“{motherhood.quote}”</blockquote>
            <Source href={motherhood.source} />
          </div>
        </section>
      </div>
    </Page>
  )
}

function Creative() {
  return (
    <Page label="The photographer in the room">
      <div className={`grid flex-1 gap-[1.4em] ${hasPhoto('ph-about-camera') ? '@2xl:grid-cols-[1.3fr_1fr]' : ''}`}>
        <div className="flex flex-col gap-[0.5em]">
          <Headline>
            The photographer <em>in the room</em>
          </Headline>
          <DropCap>{creative.text}</DropCap>
          <div>
            <EdLink to="/beyond-the-camera" solid>
              Beyond the camera →
            </EdLink>
          </div>
          <div className="mt-auto border-t border-velvet-night/45 pt-[0.6em]">
            <h3 className="ed-index-script">{growth.title}</h3>
            <p className="ed-small mt-[0.3em]">{growth.text}</p>
            <blockquote className="ed-quote mt-[0.4em] text-[1em]">“{growth.quote}”</blockquote>
            <div className="mt-[0.3em]">
              <Source href={growth.source} />
            </div>
          </div>
        </div>
        {hasPhoto('ph-about-camera') && (
          <div className="flex min-h-[12em] flex-col">
            <Photo assetId="ph-about-camera" tone="sage" className="min-h-[6em] flex-1" />
          </div>
        )}
      </div>
    </Page>
  )
}

export default function About() {
  return (
    <Binder>
      <Opening key="opening" />
      <Story key="story" />
      <Timeline key="timeline" />
      <Values key="values" />
      <Together key="together" />
      <Creative key="creative" />
    </Binder>
  )
}
