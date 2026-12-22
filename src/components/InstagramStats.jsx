// Her Instagram figures (src/content/audience.js). The totals count up the first time
// their page opens; under each share of her audience, a line as long as the share.
// The exact number is in each figure's tooltip.
import { useEffect, useRef, useState } from 'react'
import { animate } from 'motion/react'
import { instagramStats, statText } from '../content/audience.js'
import { formatDate } from '../lib/embeds.js'
import { useCalm } from '../lib/prefs.jsx'
import { useShown } from '../lib/shown.jsx'

export function StatsDate() {
  const s = instagramStats
  return (
    <p className="ed-meta">
      {s.handle} on {s.platform} / {s.period} / checked {formatDate(s.checkedAt)}
    </p>
  )
}

function Figure({ stat, run, delay }) {
  const calm = useCalm()
  const [value, setValue] = useState(stat.value)
  useEffect(() => {
    if (!run || calm) return undefined
    setValue(0)
    const c = animate(0, stat.value, {
      duration: 1.5,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(stat.unit ? Math.round(v * 10) / 10 : Math.round(v)),
      onComplete: () => setValue(stat.value),
    })
    return () => {
      c.stop()
      setValue(stat.value)
    }
  }, [run, calm, stat, delay])
  return (
    <dd className="ed-figure tabular-nums" title={stat.unit ? undefined : stat.value.toLocaleString('en-GB')}>
      <span aria-hidden="true">{statText({ ...stat, value })}</span>
      <span className="sr-only">{statText(stat)}</span>
    </dd>
  )
}

export function StatTotals({ className = '' }) {
  const ref = useRef(null)
  const shown = useShown(ref, { once: true })
  return (
    <dl ref={ref} className={`grid grid-cols-2 gap-x-[1.2em] gap-y-[0.7em] @md:grid-cols-4 ${className}`}>
      {instagramStats.totals.map((s, i) => (
        <div key={s.key} className="flex flex-col-reverse justify-end border-t border-velvet-night/45 pt-[0.45em]">
          <dt className="ed-small">{s.label}</dt>
          <Figure stat={s} run={shown} delay={0.4 + i * 0.07} />
        </div>
      ))}
    </dl>
  )
}

export function StatAudience({ className = '' }) {
  const ref = useRef(null)
  const shown = useShown(ref, { once: true })
  return (
    <div ref={ref} className={`grid content-start gap-x-[1.4em] gap-y-[0.8em] @md:grid-cols-2 ${className}`}>
      {instagramStats.audience.map((g) => (
        <section key={g.key} aria-labelledby={`aud-${g.key}`}>
          <h3 id={`aud-${g.key}`} className="ed-index-serif mb-[0.15em] !text-[0.95em]">
            {g.label}
          </h3>
          <dl className="shares" data-run={shown || undefined}>
            {g.rows.map(([label, share]) => (
              <div key={label} style={{ '--share': `${share}%` }}>
                <dt className="ed-small">{label}</dt>
                <dd className="ed-small tabular-nums">{share.toFixed(1)}%</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <section aria-labelledby="aud-cities">
        <h3 id="aud-cities" className="ed-index-serif mb-[0.15em] !text-[0.95em]">
          Top cities
        </h3>
        <ul className="shares is-plain">
          {instagramStats.topCities.map((c) => (
            <li key={c} className="ed-small">
              {c}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
