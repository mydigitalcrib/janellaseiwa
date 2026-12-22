import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FLIP_SECONDS } from './components/Binder.jsx'
import { Layout } from './components/Layout.jsx'
import { PhotoViewerProvider } from './components/PhotoViewer.jsx'
import { VideoModalProvider } from './components/VideoModal.jsx'
import { routeIndex, TurnContext } from './lib/book.jsx'
import { ContentProvider } from './lib/content.jsx'
import { PrefsProvider, useStacked } from './lib/prefs.jsx'
import { RouterProvider, useRouter } from './lib/router.jsx'
import Home from './pages/Home.jsx'

// Home loads straight away; the other pages load in the background soon after,
// so turning to them never has to wait.
const loaders = {
  about: () => import('./pages/About.jsx'),
  watch: () => import('./pages/Watch.jsx'),
  work: () => import('./pages/Work.jsx'),
  beyond: () => import('./pages/Beyond.jsx'),
  mediakit: () => import('./pages/MediaKit.jsx'),
  notfound: () => import('./pages/NotFound.jsx'),
}
const loaded = {}
const load = (key) =>
  loaded[key]?.promise ||
  (loaded[key] = {
    promise: loaders[key]().then((m) => {
      loaded[key].module = m
      return m
    }),
  }).promise
const lazyPages = Object.fromEntries(Object.keys(loaders).map((k) => [k, lazy(() => load(k))]))

function PageFor({ pageKey }) {
  // pick the component once per page, so it never remounts mid-visit
  const [Component] = useState(() => (pageKey === 'home' ? Home : loaded[pageKey]?.module?.default || lazyPages[pageKey]))
  return <Component />
}

// Changing page turns the binder too: the new page's layer lies on top of the old
// one, and its first sheet turns over the rings (forwards, the old lower page
// lifts away; backwards, the new upper page comes down). The old layer stays
// underneath until the sheet has landed.
function Layer({ dir, animate, children }) {
  const [value] = useState(() => ({ dir, animate }))
  return <TurnContext.Provider value={value}>{children}</TurnContext.Provider>
}

const layerMotion = {
  initial: { zIndex: 2 },
  animate: { zIndex: 2, '--hold': 0 },
  exit: { zIndex: 1, '--hold': 1, transition: { zIndex: { duration: 0 }, '--hold': { duration: FLIP_SECONDS + 0.1 } } },
}

function Pages() {
  const { route, pathname } = useRouter()
  const calm = useStacked() // Calm mode, or a phone: one long page
  const key = route?.key || 'notfound'
  const order = routeIndex(route) < 0 ? 99 : routeIndex(route)

  // which way the binder turns: forwards when the new page comes later in the menu
  const [nav, setNav] = useState({ path: pathname, order, dir: 1, moves: 0 })
  let { dir, moves } = nav
  if (nav.path !== pathname) {
    dir = order >= nav.order ? 1 : -1
    moves = nav.moves + 1
    setNav({ path: pathname, order, dir, moves })
  }

  useEffect(() => {
    const t = setTimeout(() => Object.keys(loaders).forEach(load), 1500)
    return () => clearTimeout(t)
  }, [])

  if (calm) {
    return (
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Suspense fallback={null}>
            <PageFor pageKey={key} />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <AnimatePresence initial={false}>
      <motion.div key={pathname} data-layer="" {...layerMotion} className="absolute inset-0" style={{ '--hold': 0 }}>
        <Layer dir={dir} animate={moves > 0}>
          <Suspense fallback={null}>
            <PageFor pageKey={key} />
          </Suspense>
        </Layer>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <PrefsProvider>
      <RouterProvider>
        <ContentProvider>
          <VideoModalProvider>
            <PhotoViewerProvider>
              <Layout>
                <Pages />
              </Layout>
            </PhotoViewerProvider>
          </VideoModalProvider>
        </ContentProvider>
      </RouterProvider>
    </PrefsProvider>
  )
}
