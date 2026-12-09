// A page that isn't in the diary.
import { routes } from '../content/routes.js'
import { Binder } from '../components/Binder.jsx'
import { Block, EdLink, Headline, IndexList, Page, Photo, Title } from '../components/Editorial.jsx'

function Lost() {
  return (
    <Page label="Page not found">
      <div className="flex flex-1 flex-col gap-[0.8em]">
        <Title as="h1" word="Lost" script="page" />
        <Headline as="p">
          This page fell out of the <em>diary</em>
        </Headline>
        <p className="ed-hint">it happens to the best of us</p>
        <div className="mt-auto flex flex-wrap gap-[0.5em]">
          <EdLink to="/" solid>
            Back to the front cover
          </EdLink>
          <EdLink to="/watch">Watch something instead</EdLink>
        </div>
      </div>
    </Page>
  )
}

function Elsewhere() {
  return (
    <Page label="Every page">
      <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[1fr_1fr]">
        <nav aria-label="Every page" className="flex flex-col gap-[0.6em]">
          <Block as="h2">Try one of these</Block>
          <IndexList items={routes.filter((r) => !r.hidden).map((r, i) => ({ key: r.key, label: r.nav, sup: String(i + 1).padStart(2, '0'), to: r.path }))} />
        </nav>
        <div className="flex min-h-[9em] flex-col">
          <Photo assetId="ph-hero-portrait" tone="rose" className="min-h-[5em] flex-1" />
        </div>
      </div>
    </Page>
  )
}

export default function NotFound() {
  return (
    <Binder>
      <Lost key="lost" />
      <Elsewhere key="elsewhere" />
    </Binder>
  )
}
