// A page that isn't in the diary.
import { routes } from '../content/routes.js'
import { Binder } from '../components/Binder.jsx'
import { Block, Copy, EdLink, Headline, IndexList, Media, Page, Spread, Title } from '../components/Editorial.jsx'
import { Pic } from '../components/Photos.jsx'

function Lost() {
  return (
    <Page label="Page not found">
      <div className="flex flex-1 flex-col gap-[0.8em]">
        <Title as="h1" word="Lost" script="page" />
        <Headline as="p">
          This page doesn’t <em>exist</em>
        </Headline>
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
    <Spread label="Every page" cols="minmax(0, 1fr) min(95cqh, 28%)">
      <Copy>
        <nav aria-label="Every page" className="flex flex-col gap-[0.6em]">
          <Block as="h2">Try one of these</Block>
          <IndexList items={routes.filter((r) => !r.hidden).map((r) => ({ key: r.key, label: r.nav, to: r.path }))} />
        </nav>
      </Copy>
      <Media>
        <Pic name="look-up" />
      </Media>
    </Spread>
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
