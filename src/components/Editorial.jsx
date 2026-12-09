// The page kit for the open binder, after Michelle's portfolio reference (9 Dec
// 2026): a small coloured label in the corner, a big light serif word with a slash
// and a script word ("WORK/Archive"), a tiny slash-separated index line, an index
// list that alternates serif and script, photos with small mono captions, tall
// condensed capitals with accent words, a coloured caption box, a mono paragraph
// with a drop cap and a big serif + script mark.
//
// Sizes are in em: every page scales with its half of the binder (.page-scroll in
// src/styles/index.css). The accent colour is one variable, --accent.
import { useRef } from 'react'
import { placeholderById } from '../content/assets.js'
import { chapterById } from '../content/chapters.js'
import { kinds, mediaUrl } from '../content/videos.js'
import { nextRoute } from '../lib/book.jsx'
import { formatDate, platformLabel } from '../lib/embeds.js'
import { Link, useRouter } from '../lib/router.jsx'
import { placeholderTones } from './chapterStyles.js'
import { PlatformIcon, Sparkle } from './Decor.jsx'
import { useVideoModal } from './VideoModal.jsx'

export function Page({ children, label, className = '', id }) {
  return (
    <article id={id} aria-label={label} className={`ed ${className}`}>
      {children}
    </article>
  )
}

// "CASE STUDIES / SINCE 2019": two short lines in the corner
export function Kicker({ lines, className = '' }) {
  return (
    <p className={`ed-kicker ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </p>
  )
}

// "WORK/Archive"
export function Title({ as: Tag = 'h2', word, script, id, className = '' }) {
  return (
    <Tag id={id} className={`ed-title ${className}`} aria-label={`${word} ${script}`}>
      <span aria-hidden="true">{word}</span>
      <span aria-hidden="true" className="ed-slash">
        /
      </span>
      <span aria-hidden="true" className="ed-script">
        {script}
      </span>
    </Tag>
  )
}

function Item({ it, className, children }) {
  if (it.to)
    return (
      <Link to={it.to} className={className} aria-current={it.current ? 'page' : undefined} target={it.external ? '_blank' : undefined}>
        {children}
      </Link>
    )
  if (it.onClick)
    return (
      <button type="button" className={className} onClick={it.onClick} aria-pressed={it.pressed}>
        {children}
      </button>
    )
  return <span className={className}>{children}</span>
}

// "ALL / IDENTITY / CAMPAIGN / DIGITAL": links, filter buttons or plain words
export function SlashLine({ items, label, className = '' }) {
  const list = (
    <ul className={`ed-slashline ${label ? '' : className}`}>
      {items.map((it) => (
        <li key={it.key ?? it.label}>
          <Item it={it}>
            {it.label}
            {it.count != null && <sup>{it.count}</sup>}
          </Item>
        </li>
      ))}
    </ul>
  )
  return label ? (
    <nav aria-label={label} className={className}>
      {list}
    </nav>
  ) : (
    list
  )
}

export function ArrowUpRight({ className = 'ed-arrow' }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  )
}

// "SEE MORE ↗"
export function More({ to, children = 'See more', external = false, className = '' }) {
  return (
    <Link to={to} className={`ed-more ${className}`} target={external ? '_blank' : undefined}>
      {children}
      <ArrowUpRight />
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  )
}

// The index down the side: serif, script, serif, script… each with a small (number)
export function IndexList({ items, label, className = '' }) {
  return (
    <ul aria-label={label} className={`ed-index ${className}`}>
      {items.map((it) => (
        <li key={it.key ?? it.label}>
          <Item it={it} className="ed-index-item">
            <span className="ed-index-label">{it.label}</span>
            {it.sup != null && <sup>({it.sup})</sup>}
          </Item>
        </li>
      ))}
    </ul>
  )
}

// A photo slot. Until Janella sends approved photos, a slot shows either a labelled
// placeholder or, where Michelle chose one, a stand-in screenshot from her public
// Instagram (src/content/assets.js, `photo`), marked "From her Instagram".
// Slots still waiting for a photo are hidden (Michelle, 9 Dec 2026: empty boxes made
// the site look unfinished to brands). Set `showEmpty` to see them while laying out.
export const hasPhoto = (assetId) => Boolean(placeholderById(assetId)?.photo)

export function Photo({ assetId, tone = 'rose', className = '', label = true, showEmpty = false }) {
  const asset = placeholderById(assetId)
  const t = placeholderTones[tone] || placeholderTones.rose
  if (!asset?.photo && !showEmpty) return null
  if (asset?.photo) {
    return (
      <div data-asset-id={assetId} className={`ed-photo is-real ${className}`}>
        <img
          src={`${import.meta.env.BASE_URL}${asset.photo.file}`}
          alt={asset.photo.shows}
          loading="lazy"
          decoding="async"
          draggable="false"
          style={{ objectPosition: asset.photo.position || '50% 35%' }}
        />
        {label && <span className="ed-photo-label">From her Instagram</span>}
      </div>
    )
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${asset?.needed || 'approved photo'}`}
      data-asset-id={assetId}
      className={`ed-photo placeholder-art ${className}`}
      style={{ '--ph-a': t.a, '--ph-b': t.b, '--ph-c': t.c }}
    >
      <Sparkle className="ed-photo-spark" />
      {label && <span className="ed-photo-label">Photo placeholder</span>}
    </div>
  )
}

// A photo with its caption underneath: a mono line, then a bold title and a place/date.
// `fill`: on wide pages the photo takes the height that is left (a fixed ratio on narrow ones).
export function Shot({ assetId, tone, meta, title, place, className = '', photoClass = 'aspect-[4/5]', fill = false, children }) {
  if (!hasPhoto(assetId)) return null
  return (
    <figure className={`ed-shot flex min-w-0 flex-col ${fill ? '@2xl:h-full @2xl:min-h-0' : ''} ${className}`}>
      <div className={`relative ${fill ? '@2xl:min-h-[4em] @2xl:flex-1' : ''}`}>
        <Photo assetId={assetId} tone={tone} className={fill ? `${photoClass} @2xl:aspect-auto @2xl:h-full` : photoClass} />
        {children}
      </div>
      {(meta || title || place) && (
        <figcaption>
          {meta && <span className="ed-meta">{meta}</span>}
          {(title || place) && (
            <span className="ed-captitle">
              <b>{title}</b>
              {place && <span>{place}</span>}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  )
}

// "SELECTED WORK": tall condensed capitals
export function Block({ as: Tag = 'h3', children, className = '', id }) {
  return (
    <Tag id={id} className={`ed-block ${className}`}>
      {children}
    </Tag>
  )
}

// Condensed capitals with accent words: <Headline>Plain <em>accent</em></Headline>
export function Headline({ as: Tag = 'h2', children, className = '', id }) {
  return (
    <Tag id={id} className={`ed-headline ${className}`}>
      {children}
    </Tag>
  )
}

// A mono paragraph that starts with a big serif capital
export function DropCap({ children, className = '' }) {
  return <p className={`ed-drop ${className}`}>{children}</p>
}

export function EdLink({ to, onClick, children, solid = false, external = false, className = '', ...rest }) {
  const cls = `ed-btn ${solid ? 'ed-btn-solid' : ''} ${className}`
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={cls} {...rest}>
        {children}
      </button>
    )
  return (
    <Link to={to} className={cls} target={external ? '_blank' : undefined} {...rest}>
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  )
}

// A small "source ↗" link to the public post a fact comes from
export function Source({ href, children = 'Source' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="ed-source">
      {children}
      <ArrowUpRight />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const tileTone = {
  'love-and-laughter': 'night',
  motherhood: 'rose',
  'family-stories': 'gold',
  creativity: 'sage',
}

// One post, shown like a photo with its caption. Pressing it opens the viewer
// (the official player loads only after the visitor presses "Load").
// A post tile. Posts with their own video file show the video (still frame,
// muted preview on hover or focus); photo posts show their photo; the others
// show a short line from the caption.
export function VideoTile({ video, list, className = '', artClass = '' }) {
  const { open } = useVideoModal()
  const chapter = chapterById(video.chapters[0])
  const t = placeholderTones[tileTone[video.chapters[0]]] || placeholderTones.rose
  const vid = useRef(null)
  const preview = (on) => {
    const v = vid.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.book === 'stack') return
    if (on) v.play().catch(() => {})
    else {
      v.pause()
      v.currentTime = 0
    }
  }
  return (
    <figure className={`ed-tile ${className}`}>
      <button
        type="button"
        onClick={(e) => open(video, list, e.currentTarget)}
        onMouseEnter={() => preview(true)}
        onMouseLeave={() => preview(false)}
        onFocus={() => preview(true)}
        onBlur={() => preview(false)}
        className={`ed-tile-art ${video.file || video.photo ? 'has-video' : 'placeholder-art'} ${artClass}`}
        style={video.file || video.photo ? undefined : { '--ph-a': t.a, '--ph-b': t.b, '--ph-c': t.c }}
        aria-label={`${video.file || !video.photo ? 'Watch' : 'View'} “${video.title}”, ${platformLabel(video.platform)} ${kinds[video.kind]} from ${formatDate(video.date)}`}
      >
        {!video.file && video.photo && <img className="ed-tile-video" src={mediaUrl(video.photo)} alt="" loading="lazy" decoding="async" draggable="false" />}
        {video.file && (
          <video
            ref={vid}
            className="ed-tile-video"
            src={mediaUrl(video.file)}
            poster={video.poster ? mediaUrl(video.poster) : undefined}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        )}
        <span className="ed-tile-top">
          <PlatformIcon platform={video.platform} className="ed-icon" />
          {video.sponsor?.length > 0 ? <span className="ed-fave">Sponsored</span> : video.fanFavourite && <span className="ed-fave">Fan fave</span>}
        </span>
        {!video.file && !video.photo && <span className="ed-tile-quote">“{video.caption}”</span>}
        {!(video.photo && !video.file) && (
          <span className="ed-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        )}
      </button>
      <figcaption>
        <span className="ed-meta">
          {kinds[video.kind]} / {chapter ? chapter.title : 'Studio'}
          {video.account !== '@janellaseiwa' ? ` / ${video.account}` : ''}
        </span>
        <span className="ed-captitle">
          <b>{video.title}</b>
          <span>{formatDate(video.date, { month: 'short', year: 'numeric' })}</span>
        </span>
      </figcaption>
    </figure>
  )
}

// Fills the last half of a spread when a page has an odd number of pages
export function EndPage() {
  const { route } = useRouter()
  const next = nextRoute(route)
  return (
    <Page label="Notes" className="ed-notes">
      <div className="ed-ruled mt-[0.8em] flex-1" aria-hidden="true" />
      <p className="ed-next">
        {next ? (
          <>
            Next: <Link to={next.path}>{next.nav}</Link> <span aria-hidden="true">↓</span>
          </>
        ) : (
          'The end, for now.'
        )}
      </p>
    </Page>
  )
}
