// /media-kit: a printable kit on one spread (not in the menu, never indexed).
// Visitors see her Instagram figures (src/content/audience.js); the local preview
// (npm run dev) shows the full layout with PLACEHOLDER values.
import { analytics } from '../content/analytics.js'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { formats } from '../content/work.js'
import { AnalyticsPanel, analyticsPreviewAllowed } from '../components/AnalyticsSection.jsx'
import { Binder } from '../components/Binder.jsx'
import { StatAudience, StatTotals, StatsDate } from '../components/InstagramStats.jsx'
import { Copy, EdLink, Headline, IndexList, Media, Page, SlashLine, Spread, Title } from '../components/Editorial.jsx'
import { Pic } from '../components/Photos.jsx'

const kitLink = `/work-with-me?type=${encodeURIComponent('Media kit request')}#inquiry`

function Front({ showFull }) {
  return (
    <Spread label="Media kit" cols="minmax(0, 1fr) 12em min(88cqh, 26%)">
      <Copy className="gap-[0.7em]">
        <Title as="h1" word="Media" script="kit" />
        <p className="ed-meta">
          {site.name} / {site.handle} / {site.niche} / {site.basedIn}
        </p>
        <p className="ed-body">{site.tagline}</p>
        <SlashLine items={formats.map((f) => ({ key: f.title, label: f.title }))} />
        <p className="ed-small mt-auto border-t border-velvet-night/45 pt-[0.5em]">
          Partnerships: {site.contact.name}, {site.contact.role} ·{' '}
          <a className="underline" href={`mailto:${site.contact.email}`}>
            {site.contact.email}
          </a>{' '}
          · Rates on request
        </p>
      </Copy>
      <Copy className="gap-[0.8em]">
        {showFull && (
          <button type="button" className="ed-btn ed-btn-solid no-print" onClick={() => window.print()}>
            Save as PDF
          </button>
        )}
        <IndexList label="Content pillars" className="mt-auto" items={chapters.map((c) => ({ key: c.id, label: c.title }))} />
      </Copy>
      <Media>
        <Pic name="sofa" list={['sofa', 'headshot', 'diner', 'magenta']} />
      </Media>
    </Spread>
  )
}

function Figures({ showFull }) {
  if (showFull) {
    return (
      <Page label="Audience and analytics">
        <div className="text-[0.72em]">
          <AnalyticsPanel />
        </div>
      </Page>
    )
  }
  return (
    <Page label="Audience numbers">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col gap-[0.6em]">
          <Headline>
            Audience <em>numbers</em>
          </Headline>
          <StatsDate />
          <StatTotals className="my-auto" />
          <div>
            <EdLink to={kitLink} solid>
              Request the media kit
            </EdLink>
          </div>
        </div>
        <StatAudience />
      </div>
    </Page>
  )
}

export default function MediaKit() {
  const showFull = (analytics.publicVisibility && analytics.status === 'verified') || analyticsPreviewAllowed
  return (
    <Binder>
      <Front key="front" showFull={showFull} />
      <Figures key="figures" showFull={showFull} />
    </Binder>
  )
}
