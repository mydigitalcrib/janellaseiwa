// The back cover: the last spread of the binder (after Beyond the Camera), and the
// foot of every page in Calm mode. Brand contact always goes to Michelle.
import { routes } from '../content/routes.js'
import { site } from '../content/site.js'
import { usePrefs } from '../lib/prefs.jsx'
import { PlatformIcon } from './Decor.jsx'
import { Block, DropCap, EdLink, Headline, IndexList, Page, Title } from './Editorial.jsx'

const pad = (n) => String(n).padStart(2, '0')

export function CalmSwitch({ className = '' }) {
  const { calm, setCalm } = usePrefs()
  return (
    <button type="button" role="switch" aria-checked={calm} onClick={() => setCalm(!calm)} className={`ed-switch ${className}`}>
      <span aria-hidden="true" className="ed-switch-track">
        <span className="ed-switch-dot" />
      </span>
      Calm mode (no animations)
    </button>
  )
}

export function BackCover() {
  return (
    <Page label="Back cover">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1fr_12em]">
        <div className="flex flex-col gap-[0.9em]">
          <Title word="Next" script="chapter" />
          <Headline as="p">
            Let’s write the <em>next chapter</em> together.
          </Headline>
          <p className="ed-body max-w-[30em]">
            All partnerships are handled by {site.contact.name}, {site.contact.role}.
          </p>
          <div className="flex flex-wrap gap-[0.6em]">
            <EdLink to="/work-with-me#inquiry" solid>
              Start a brand inquiry
            </EdLink>
            <EdLink to={`mailto:${site.contact.email}`}>Email {site.contact.name}</EdLink>
          </div>
        </div>
        <nav aria-label="Every page" className="self-end">
          <IndexList
            items={routes
              .filter((r) => !r.hidden)
              .map((r, i) => ({ key: r.key, label: r.nav, sup: pad(i + 1), to: r.path }))}
          />
        </nav>
      </div>
    </Page>
  )
}

export function InsideBackCover() {
  return (
    <Page label="Inside back cover">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-[0.9em]">
          <Block>Follow the diary</Block>
          <ul className="flex flex-wrap gap-[0.6em]">
            {site.socials.map((s) => (
              <li key={s.platform}>
                <EdLink to={s.url} external>
                  <PlatformIcon platform={s.platform} className="ed-icon" /> {s.label} {s.handle}
                </EdLink>
              </li>
            ))}
          </ul>
          <DropCap>
            The photos are stand-ins from her Instagram until Janella sends her own. A few videos play right here; the rest open in the
            official Instagram and TikTok players, only after you press “Load”. Her studios: CensoredVisions and Cipher 5tudios, on the Beyond the Camera pages.
          </DropCap>
        </div>
        <div className="flex flex-col justify-between gap-[0.9em]">
          <CalmSwitch />
          <p className="ed-hint">psst… this diary has three secrets. Try typing “herh”.</p>
          <p className="ed-meta">
            © 2026 {site.name} · No tracking on this site
            {site.launch.status === 'proposal' ? ' · Proposal, not published' : ''}
          </p>
        </div>
      </div>
    </Page>
  )
}
