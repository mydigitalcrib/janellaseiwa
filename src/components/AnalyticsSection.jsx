// Audience & analytics. While analytics.publicVisibility is false (it is until
// Janella and Michelle approve real figures), visitors see a "request the media
// kit" card instead. In local development there's a switch to preview the
// hidden layout, which shows only PLACEHOLDER values.
import { useState } from 'react'
import { allMetrics, analytics, engagementMethod, engagementRate } from '../content/analytics.js'
import { useRouter } from '../lib/router.jsx'
import { PlatformIcon, Sparkle, Sticker } from './Decor.jsx'

export const analyticsPreviewAllowed = Boolean(import.meta.env.DEV)

function Value({ metric, className = '' }) {
  const ph = metric.status !== 'verified'
  return (
    <span className={className}>
      {ph ? (
        <span className="inline-block rounded-md border border-dashed border-blushed-earth px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-blushed-earth">
          {metric.display}
        </span>
      ) : (
        <span className="font-display text-3xl font-semibold text-burgundy">{metric.display}</span>
      )}
    </span>
  )
}

export function MediaKitGate() {
  const { navigate } = useRouter()
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-velvet-night p-8 text-silk-ivory shadow-[var(--shadow-lifted)] md:p-12">
      <div className="on-dark relative z-10 max-w-2xl">
        <p className="kicker">Audience &amp; analytics</p>
        <h3 className="mt-3 display-md text-silk-ivory">The numbers are shared privately, with brands who ask.</h3>
        <p className="mt-4 text-nude-ember">
          Followers, reach, engagement, audience demographics and campaign results come in Janella’s media kit, verified
          and dated, from {`Michelle at Stride Talent`}.
        </p>
        <button
          type="button"
          className="btn btn-gold mt-6"
          onClick={() => navigate(`/work-with-me?type=${encodeURIComponent('Media kit request')}#inquiry`)}
        >
          Request the media kit
        </button>
      </div>
      <Sparkle className="absolute -bottom-10 -right-6 size-64 text-burgundy" />
    </div>
  )
}

function Calculator() {
  const [n, setN] = useState({ likes: '', comments: '', saves: '', shares: '', base: '' })
  const num = (k) => Number(n[k]) || 0
  const result = engagementRate({ likes: num('likes'), comments: num('comments'), saves: num('saves'), shares: num('shares') }, num('base'))
  const field = (k, label) => (
    <label key={k} className="block text-sm font-semibold text-burgundy">
      {label}
      <input
        inputMode="numeric"
        className="mt-1 w-full rounded-xl border-2 border-feathers bg-silk-ivory px-3 py-2 font-mono text-velvet-night focus:border-burgundy focus:outline-none"
        value={n[k]}
        onChange={(e) => setN((s) => ({ ...s, [k]: e.target.value.replace(/[^\d]/g, '') }))}
      />
    </label>
  )
  return (
    <div className="rounded-2xl bg-paper-shade p-5">
      <p className="font-semibold text-burgundy">Try the formula</p>
      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-5">
        {field('likes', 'Likes')}
        {field('comments', 'Comments')}
        {field('saves', 'Saves')}
        {field('shares', 'Shares')}
        {field('base', 'Reach')}
      </div>
      <p className="mt-4 text-velvet-night" aria-live="polite">
        Engagement rate: <strong className="font-display text-2xl text-burgundy">{result === null ? '—' : `${result}%`}</strong>
      </p>
    </div>
  )
}

export function AnalyticsPanel() {
  const metrics = allMetrics()
  const pending = metrics.filter((m) => m.status !== 'verified').length
  return (
    <div className="space-y-8 rounded-[var(--radius-card)] border-2 border-dashed border-blushed-earth bg-silk-ivory p-6 md:p-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="kicker">Internal preview · hidden from visitors</p>
          <h3 className="mt-2 display-md">Audience &amp; analytics</h3>
        </div>
        <Sticker tone="roseBare" shape="pill" tilt={4}>
          {pending} of {metrics.length} values are PLACEHOLDER
        </Sticker>
      </div>

      <dl className="grid gap-3 text-sm md:grid-cols-3">
        <div className="rounded-2xl bg-paper-shade p-4">
          <dt className="kicker">Source</dt>
          <dd className="mt-1 text-velvet-night">{analytics.source}</dd>
        </div>
        <div className="rounded-2xl bg-paper-shade p-4">
          <dt className="kicker">Period</dt>
          <dd className="mt-1"><Value metric={analytics.period} /></dd>
        </div>
        <div className="rounded-2xl bg-paper-shade p-4">
          <dt className="kicker">Verified</dt>
          <dd className="mt-1 text-velvet-night">{analytics.verifiedAt || 'Not yet (PLACEHOLDER)'}</dd>
        </div>
      </dl>

      <div className="grid gap-5 md:grid-cols-2">
        {analytics.platforms.map((p) => (
          <div key={p.platform} className="rounded-2xl bg-nude-ember/40 p-5">
            <p className="flex items-center gap-2 font-display text-2xl font-semibold text-burgundy">
              <PlatformIcon platform={p.platform} className="size-5" /> {p.platform === 'tiktok' ? 'TikTok' : 'Instagram'}
              <span className="font-mono text-xs font-normal text-blushed-earth">{p.handle}</span>
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {Object.entries(p)
                .filter(([k]) => !['platform', 'handle'].includes(k))
                .map(([k, m]) => (
                  <div key={k}>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-blushed-earth">{k.replace(/([A-Z])/g, ' $1')}</dt>
                    <dd><Value metric={m} /></dd>
                  </div>
                ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-paper-shade p-5">
          <p className="font-display text-xl font-semibold text-burgundy">Age</p>
          <ul className="mt-3 space-y-2">
            {analytics.demographics.age.map((a) => (
              <li key={a.label} className="grid grid-cols-[4rem_1fr_auto] items-center gap-3 text-sm">
                <span className="font-mono text-velvet-night">{a.label}</span>
                <span className="h-3 rounded-full bg-[repeating-linear-gradient(45deg,var(--color-nude-ember)_0_6px,transparent_6px_12px)]" aria-hidden="true" />
                <Value metric={a.share} />
              </li>
            ))}
          </ul>
          <p className="mt-4 font-display text-xl font-semibold text-burgundy">Gender</p>
          <ul className="mt-2 space-y-2 text-sm">
            {analytics.demographics.gender.map((g) => (
              <li key={g.label} className="flex justify-between gap-3"><span>{g.label}</span><Value metric={g.share} /></li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-paper-shade p-5">
          <p className="font-display text-xl font-semibold text-burgundy">Top countries and cities</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[...analytics.demographics.topCountries, ...analytics.demographics.topCities].map((c, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-blushed-earth">#{c.rank}</span>
                <Value metric={c.label} />
                <Value metric={c.share} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-paper-shade p-5">
          <p className="font-display text-xl font-semibold text-burgundy">Top content</p>
          <ol className="mt-3 space-y-2 text-sm">
            {analytics.topContent.map((t) => (
              <li key={t.rank} className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-blushed-earth">#{t.rank}</span> <Value metric={t.title} /> <Value metric={t.views} /> <Value metric={t.engagementRate} />
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-paper-shade p-5">
          <p className="font-display text-xl font-semibold text-burgundy">Campaign results</p>
          <ul className="mt-3 space-y-3 text-sm">
            {analytics.campaigns.map((c) => (
              <li key={c.slot} className="flex flex-wrap items-center gap-2">
                <Value metric={c.brand} /> <Value metric={c.deliverables} /> <Value metric={c.reach} /> <Value metric={c.result} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-4">
        <p className="font-display text-2xl font-semibold text-burgundy">How engagement rate is calculated</p>
        <div className="grid gap-4 md:grid-cols-2">
          {[engagementMethod.byReach, engagementMethod.byFollowers].map((m) => (
            <div key={m.name} className="rounded-2xl bg-paper-shade p-5">
              <p className="font-semibold text-burgundy">{m.name}</p>
              <p className="mt-2 rounded-lg bg-silk-ivory px-3 py-2 font-mono text-sm text-velvet-night">{m.formula}</p>
              <p className="mt-2 text-sm text-velvet-night">{m.why}</p>
            </div>
          ))}
        </div>
        <ul className="list-disc space-y-1 pl-5 text-sm text-velvet-night">
          {engagementMethod.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Calculator />
      </div>
    </div>
  )
}

export function AnalyticsSection() {
  const [preview, setPreview] = useState(false)
  if (analytics.publicVisibility && analytics.status === 'verified') return <AnalyticsPanel />
  return (
    <div className="space-y-6">
      <MediaKitGate />
      {analyticsPreviewAllowed && (
        <div className="space-y-4">
          <button type="button" className="chip text-burgundy" aria-expanded={preview} onClick={() => setPreview((p) => !p)}>
            {preview ? 'Hide' : 'Show'} the hidden analytics layout (local preview only)
          </button>
          {preview && <AnalyticsPanel />}
        </div>
      )}
    </div>
  )
}
