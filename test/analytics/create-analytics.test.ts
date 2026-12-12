/** @vitest-environment happy-dom */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createAnalytics, resetAnalyticsClientConfig, resetUmamiPending, setAnalyticsClientConfig } from '../../src/lib/analytics'
import { resolveAnalyticsConfig } from '../../src/lib/analytics/config'

describe('createAnalytics', () => {
  afterEach(() => {
    resetUmamiPending()
    resetAnalyticsClientConfig()
    delete (window as Window & { umami?: unknown }).umami
  })

  it('no-ops when config is empty', () => {
    const analytics = createAnalytics(() => resolveAnalyticsConfig({}))
    expect(analytics.isEnabled()).toBe(false)
    expect(() => analytics.track('click')).not.toThrow()
  })

  it('forwards track(name, data) to umami', () => {
    const track = vi.fn()
    ;(window as Window & { umami: { track: typeof track } }).umami = { track }
    const config = resolveAnalyticsConfig({
      umamiUrl: 'https://umami.example.com',
      umamiWebsiteId: 'site-1',
      enabled: true,
    })
    setAnalyticsClientConfig(config)

    const analytics = createAnalytics()
    analytics.track('signup-button', { plan: 'pro' })
    expect(track).toHaveBeenCalledWith('signup-button', { plan: 'pro' })
  })
})
