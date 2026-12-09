// /media-kit: a printable kit on one spread (not in the menu, never indexed).
// Visitors see a request card until analytics are approved; the local preview
// (npm run dev) shows the full layout with PLACEHOLDER values.
import { analytics } from '../content/analytics.js'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { formats } from '../content/work.js'
import { AnalyticsPanel, analyticsPreviewAllowed } from '../components/AnalyticsSection.jsx'
import { Binder } from '../components/Binder.jsx'
import { DropCap, EdLink, Headline, IndexList, Page, Photo, SlashLine, Title } from '../components/Editorial.jsx'

const kitLink = `/work-with-me?type=${encodeURIComponent('Media kit request')}#inquiry`

function Front({ showFull }) {
  return (
    <Page label="Media kit">
      <div className="grid flex-1 gap-[1.3em] @2xl:grid-cols-[11em_1fr]">
        <div className="flex flex-col justify-end gap-[1em]">
          <IndexList label="Content pillars" className="hidden @2xl:block" items={chapters.map((c) => ({ key: c.id, label: c.title, sup: c.number }))} />
        </div>
        <div className="flex min-w-0 flex-col gap-[0.8em]">
          <div className="flex items-start justify-between gap-[1em]">
            <div className="min-w-0">
              <Title as="h1" word="Media" script="kit" />
              <p className="ed-meta mt-[0.6em]">
                {site.name} / {site.handle} / {site.niche} / {site.basedIn}
              </p>
            </div>
            {showFull && (
              <button type="button" className="ed-btn ed-btn-solid no-print shrink-0" onClick={() => window.print()}>
                Print or save as PDF
              </button>
            )}
          </div>
          <div className="grid flex-1 gap-[0.9em] @2xl:min-h-0 @2xl:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-[0.6em]">
              <DropCap>{site.tagline}</DropCap>
              <p className="ed-label !mb-0">Formats</p>
              <SlashLine items={formats.map((f) => ({ key: f.title, label: f.title }))} />
              <p className="ed-small mt-auto border-t border-velvet-night/45 pt-[0.5em]">
                Partnerships: {site.contact.name}, {site.contact.role} ·{' '}
                <a className="underline" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>{' '}
                · Rates on request
              </p>
            </div>
            <Photo assetId="ph-work-portrait" tone="gold" className="aspect-[4/5] @2xl:aspect-auto @2xl:h-full" />
          </div>
        </div>
      </div>
    </Page>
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
    <Page label="Audience and analytics">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-[0.8em]">
          <Headline>
            The numbers are shared <em>privately</em>, with brands who ask
          </Headline>
          <DropCap>
            Followers, reach, engagement, audience demographics and campaign results come in Janella’s media kit, verified and dated, from{' '}
            {site.contact.name} at Stride Talent.
          </DropCap>
          <div>
            <EdLink to={kitLink} solid>
              Request the media kit
            </EdLink>
          </div>
        </div>
        <div className="flex min-h-[10em] flex-col">
          <Photo assetId="ph-hero-portrait" tone="rose" className="min-h-[6em] flex-1" />
        </div>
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
