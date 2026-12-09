// The analytics model holds placeholders only, stays hidden from visitors, and
// computes engagement the documented way.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { analytics, allMetrics, engagementRate, engagementMethod } from '../src/content/analytics.js'

test('every metric is still a placeholder', () => {
  const metrics = allMetrics()
  assert.ok(metrics.length > 10)
  for (const m of metrics) {
    assert.equal(m.status, 'placeholder', JSON.stringify(m))
    assert.equal(m.value, null, JSON.stringify(m))
  }
})

test('the analytics section is hidden from visitors until approved', () => {
  assert.equal(analytics.status, 'placeholder')
  assert.equal(analytics.publicVisibility, false)
})

test('engagement rate: interactions ÷ base × 100, one decimal', () => {
  assert.equal(engagementRate({ likes: 900, comments: 50, saves: 30, shares: 20 }, 20000), 5)
  assert.equal(engagementRate({ likes: 123, comments: 4 }, 3000), 4.2)
  assert.equal(engagementRate({ likes: 10 }, 0), null)
  assert.equal(engagementRate({ likes: 10 }, -5), null)
  assert.ok(engagementMethod.byReach && engagementMethod.byFollowers)
})
