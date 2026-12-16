// Her Instagram figures (src/content/audience.js): plain figures and short lists.
// The exact number is in each figure's tooltip.
import { instagramStats, statText } from '../content/audience.js'
import { formatDate } from '../lib/embeds.js'

export function StatsDate() {
  const s = instagramStats
  return (
    <p className="ed-meta">
      {s.handle} on {s.platform} / {s.period} / checked {formatDate(s.checkedAt)}
    </p>
  )
}

export function StatTotals({ className = '' }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-[1.2em] gap-y-[0.7em] @md:grid-cols-4 ${className}`}>
      {instagramStats.totals.map((s) => (
        <div key={s.key} className="flex flex-col-reverse justify-end border-t border-velvet-night/45 pt-[0.45em]">
          <dt className="ed-small">{s.label}</dt>
          <dd className="ed-figure" title={s.unit ? undefined : s.value.toLocaleString('en-GB')}>
            {statText(s)}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function StatAudience({ className = '' }) {
  return (
    <div className={`grid content-start gap-x-[1.2em] gap-y-[0.7em] @md:grid-cols-2 ${className}`}>
      {instagramStats.audience.map((g) => (
        <section key={g.key} aria-labelledby={`aud-${g.key}`}>
          <h3 id={`aud-${g.key}`} className="ed-index-serif mb-[0.25em] !text-[0.95em]">
            {g.label}
          </h3>
          <dl>
            {g.rows.map(([label, share]) => (
              <div key={label} className="flex justify-between gap-[0.6em] border-t border-velvet-night/25 py-[0.16em]">
                <dt className="ed-small">{label}</dt>
                <dd className="ed-small tabular-nums">{share.toFixed(1)}%</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section aria-labelledby="aud-cities">
        <h3 id="aud-cities" className="ed-index-serif mb-[0.25em] !text-[0.95em]">
          Top cities
        </h3>
        <ul>
          {instagramStats.topCities.map((c) => (
            <li key={c} className="ed-small border-t border-velvet-night/25 py-[0.16em]">
              {c}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
