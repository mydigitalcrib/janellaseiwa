// Watch me: the filters on the first page, then her posts, a few per binder page
// (as many as fit on the page). Changing a filter keeps you on the first spread,
// with the first results on the page below.
import { useEffect, useMemo, useState } from 'react'
import { chapters } from '../content/chapters.js'
import { site } from '../content/site.js'
import { chaptersWithPosts, videoById, videosFirst, visibleVideos } from '../content/videos.js'
import { Binder } from '../components/Binder.jsx'
import { PlatformIcon } from '../components/Decor.jsx'
import { Block, Copy, EdLink, IndexList, Media, Page, SlashLine, Spread, Title, VideoTile } from '../components/Editorial.jsx'
import { PhotoStrip } from '../components/Photos.jsx'
import { usePageSize } from '../lib/book.jsx'
import { useContent } from '../lib/content.jsx'
import { useRouter, withBase } from '../lib/router.jsx'

const platformFilters = [
  { id: 'all', label: 'Everything' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
]

function readParams() {
  const p = new URLSearchParams(window.location.search)
  const chapter = p.get('chapter')
  const platform = p.get('platform')
  return {
    chapter: chapters.some((c) => c.id === chapter) ? chapter : 'all',
    platform: ['instagram', 'tiktok'].includes(platform) ? platform : 'all',
  }
}

// how many posts fit on one binder page
function perPage(size) {
  if (!size) return Infinity
  if (size.w < 520) return 4
  const cols = size.w >= 760 ? 4 : 3
  return cols * (size.h >= 450 ? 2 : 1)
}

// One post stands for each chapter: pointing at it opens it up, pressing it picks the chapter
const CHAPTER_POSTS = { 'love-and-laughter': 'tt-cant-get-enough', 'family-stories': 'ig-back-in-the-kitchen', creativity: 'cipher-iphone-wedding' }

function Filters({ filters, set, sort, setSort, count, shown, total, chapterList }) {
  const [point, setPoint] = useState(null)
  const pictured = chapterList.filter((c) => CHAPTER_POSTS[c.id])
  const chosen = pictured.findIndex((c) => c.id === filters.chapter)
  return (
    <Spread label="Watch me" cols="minmax(0, 1fr) min(260cqh, 52%)">
      <Copy>
        <div className="grid flex-1 gap-[1.4em] @2xl:grid-cols-[minmax(0,1fr)_11.5em]">
          <div className="flex min-w-0 flex-col gap-[0.7em]">
            <Title as="h1" word="Watch" script="me" />
            <div role="group" aria-label="Platform">
              <SlashLine
                items={platformFilters.map((p) => ({
                  key: p.id,
                  label: p.label,
                  count: count({ platform: p.id }),
                  onClick: () => set({ platform: p.id }),
                  pressed: filters.platform === p.id,
                }))}
              />
            </div>
            <div className="flex flex-wrap items-center gap-[0.6em]">
              <label className="ed-chip gap-[0.6em]">
                Sort
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-transparent uppercase">
                  <option value="videos">Videos first</option>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </label>
              <p className="ed-small" aria-live="polite">
                Showing {shown} of {total}
              </p>
            </div>
            <div className="mt-auto flex flex-wrap gap-[0.5em]">
              {site.socials.map((s) => (
                <EdLink key={s.platform} to={s.url} external>
                  <PlatformIcon platform={s.platform} className="ed-icon" /> {s.label}
                </EdLink>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Her chapters" className="self-end">
            <IndexList
              items={[
                { key: 'all', label: 'All chapters', sup: count({ chapter: 'all' }), onClick: () => set({ chapter: 'all' }), pressed: filters.chapter === 'all' },
                ...chapterList.map((c) => ({
                  key: c.id,
                  label: c.title,
                  sup: count({ chapter: c.id }),
                  onClick: () => set({ chapter: c.id }),
                  onPoint: () => setPoint(pictured.indexOf(c)),
                  pressed: filters.chapter === c.id,
                })),
              ]}
            />
          </div>
        </div>
      </Copy>
      <Media>
        <PhotoStrip
          label="Her chapters, in pictures"
          active={point ?? Math.max(0, chosen)}
          onActive={setPoint}
          items={pictured.map((c) => ({
            key: c.id,
            video: videoById(CHAPTER_POSTS[c.id]),
            caption: c.title,
            label: `Show ${c.title}`,
            pressed: filters.chapter === c.id,
            onPress: () => set({ chapter: filters.chapter === c.id ? 'all' : c.id }),
          }))}
        />
      </Media>
    </Spread>
  )
}

function Results({ items, list, page, pages, from, reset }) {
  if (!list.length) {
    return (
      <Page label="No posts">
        <div className="flex flex-1 flex-col items-start justify-center gap-[0.8em]">
          <Block as="h2">No pages match that, yet.</Block>
          <EdLink onClick={reset} solid>
            Show everything
          </EdLink>
        </div>
      </Page>
    )
  }
  return (
    <Page label={`Posts, page ${page + 1} of ${pages}`}>
      <div className="flex items-baseline justify-between gap-[1em]">
        <h2 className="ed-block !text-[1.5em]">
          Selected posts
        </h2>
        <p className="ed-meta">
          {from + 1}–{from + items.length} of {list.length}
        </p>
      </div>
      <ul className="mt-[0.7em] grid flex-1 grid-cols-2 gap-[0.8em] @lg:grid-cols-3 @3xl:grid-cols-4">
        {items.map((v) => (
          <li key={v.id} className="flex min-h-0">
            <VideoTile video={v} list={list} className="w-full" artClass="min-h-[5.5em]" />
          </li>
        ))}
      </ul>
    </Page>
  )
}

// while this page is on its way out, the address already belongs to the next one
const isHere = () => window.location.pathname.replace(/\/$/, '') === withBase('/watch')

export default function Watch() {
  const { videos } = useContent()
  const { nonce } = useRouter()
  const size = usePageSize()
  const [filters, setFilters] = useState(readParams)
  const [sort, setSort] = useState('videos')

  useEffect(() => {
    if (isHere()) setFilters(readParams())
  }, [nonce])

  // only chapters with posts visitors can see; an old link to an empty one shows everything
  const withPosts = useMemo(() => chaptersWithPosts(videos, site.privacy), [videos])
  useEffect(() => {
    if (filters.chapter !== 'all' && !withPosts.has(filters.chapter)) setFilters((f) => ({ ...f, chapter: 'all' }))
  }, [filters.chapter, withPosts])

  // keep the address in step so a filtered view can be shared
  useEffect(() => {
    if (!isHere()) return
    const p = new URLSearchParams()
    if (filters.chapter !== 'all') p.set('chapter', filters.chapter)
    if (filters.platform !== 'all') p.set('platform', filters.platform)
    const q = p.toString()
    window.history.replaceState({}, '', withBase(`/watch${q ? `?${q}` : ''}`))
  }, [filters])

  const all = useMemo(() => visibleVideos(videos, site.privacy), [videos])
  const shown = useMemo(() => {
    const list = all.filter(
      (v) =>
        (filters.platform === 'all' || v.platform === filters.platform) &&
        (filters.chapter === 'all' || v.chapters.includes(filters.chapter)),
    )
    const byDate = (a, b) => (sort === 'oldest' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))
    return [...list].sort((a, b) => (sort === 'videos' ? videosFirst(a, b) || byDate(a, b) : byDate(a, b)))
  }, [all, filters, sort])

  const set = (patch) => setFilters((f) => ({ ...f, ...patch }))
  const reset = () => setFilters({ chapter: 'all', platform: 'all' })
  const count = (patch) =>
    all.filter(
      (v) =>
        ((patch.platform ?? filters.platform) === 'all' || v.platform === (patch.platform ?? filters.platform)) &&
        ((patch.chapter ?? filters.chapter) === 'all' || v.chapters.includes(patch.chapter ?? filters.chapter)),
    ).length

  const n = perPage(size)
  const chunks = []
  for (let i = 0; i < shown.length; i += n) chunks.push(shown.slice(i, i + n))
  if (!chunks.length) chunks.push([])

  return (
    <Binder>
      <Filters key="filters" filters={filters} set={set} sort={sort} setSort={setSort} count={count} shown={shown.length} total={all.length} chapterList={chapters.filter((c) => withPosts.has(c.id))} />
      {chunks.map((items, i) => (
        <Results
          key={`results-${i}`}
          items={items}
          list={shown}
          page={i}
          pages={chunks.length}
          from={i * (Number.isFinite(n) ? n : 0)}
          reset={reset}
        />
      ))}
    </Binder>
  )
}
