// The back cover: the last spread of the binder (after Beyond the Camera), and the
// foot of every page in Calm mode. Brand contact always goes to Michelle.
import { routes } from '../content/routes.js'
import { site } from '../content/site.js'
import { usePrefs } from '../lib/prefs.jsx'
import { PlatformIcon } from './Decor.jsx'
import { Block, Copy, DropCap, EdLink, IndexList, Media, Spread, Title } from './Editorial.jsx'
import { Pic, PhotoStrip } from './Photos.jsx'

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
    <Spread label="Back cover" cols="minmax(0, 1fr) 13em min(88cqh, 26%)">
      <Copy className="gap-[0.8em]">
        <Title word="Work" script="together" />
        <p className="ed-body max-w-[30em]">
          All partnerships are handled by {site.contact.name}, {site.contact.role}.
        </p>
        <div className="mt-auto flex flex-wrap gap-[0.6em]">
          <EdLink to="/work-with-me#inquiry" solid>
            Start a brand inquiry
          </EdLink>
          <EdLink to={`mailto:${site.contact.email}`}>Email {site.contact.name}</EdLink>
        </div>
      </Copy>
      <Copy>
        <nav aria-label="Every page" className="mt-auto">
          <IndexList
            items={routes
              .filter((r) => !r.hidden)
              .map((r) => ({ key: r.key, label: r.nav, to: r.path }))}
          />
        </nav>
      </Copy>
      <Media>
        <Pic name="magenta" />
      </Media>
    </Spread>
  )
}

export function InsideBackCover() {
  return (
    <Spread label="Inside back cover" cols="minmax(0, 1fr) min(240cqh, 54%)">
      <Copy className="gap-[0.8em]">
        <Block>Follow Janella</Block>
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
          Her newest videos are on Instagram and TikTok. Her studios, CensoredVisions and Cipher 5tudios, have their own pages under Beyond the
          camera.
        </DropCap>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-[0.8em]">
          <CalmSwitch />
          <p className="ed-small">© 2026 {site.name}. No tracking on this site.</p>
        </div>
      </Copy>
      <Media>
        <PhotoStrip items={[{ photo: 'braids' }, { photo: 'garden' }, { photo: 'gold' }]} start={1} label="Portraits of Janella" />
      </Media>
    </Spread>
  )
}
