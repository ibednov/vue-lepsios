import { describe, expect, it } from 'vitest'
import { resolveAnalyticsConfig } from '../../src/lib/analytics/config'
import { createAnalytics } from '../../src/lib/analytics/create-analytics'
import { canInitGlitchtip } from '../../src/lib/analytics/glitchtip'
import { canSendUmami, injectUmamiScript, trackUmamiEvent } from '../../src/lib/analytics/umami'

describe('ssr safety', () => {
  const configured = resolveAnalyticsConfig({
    umamiUrl: 'https://umami.example.com',
    umamiWebsiteId: 'site-1',
    glitchtipDsn: 'https://key@glitchtip.example.com/1',
    enabled: true,
  })

  it('does not touch window and does not throw without a browser', () => {
    const analytics = createAnalytics(() => configured)
    expect(analytics.isEnabled()).toBe(false)
    expect(() => analytics.track('server-click')).not.toThrow()
    expect(canSendUmami(configured)).toBe(false)
    expect(injectUmamiScript(configured)).toBe(false)
    expect(trackUmamiEvent(configured, 'server-click')).toBe(false)
    expect(canInitGlitchtip(configured)).toBe(false)
  })
})
