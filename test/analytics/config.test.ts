import { describe, expect, it } from 'vitest'
import { isGlitchtipConfigured, isUmamiConfigured, resolveAnalyticsConfig } from '../../src/lib/analytics/config'

describe('resolveAnalyticsConfig', () => {
  it('returns a disabled no-op config when public runtime is empty', () => {
    const config = resolveAnalyticsConfig({})
    expect(config.enabled).toBe(false)
    expect(config.umamiUrl).toBe('')
    expect(config.umamiWebsiteId).toBe('')
    expect(config.glitchtipDsn).toBe('')
    expect(isUmamiConfigured(config)).toBe(false)
    expect(isGlitchtipConfigured(config)).toBe(false)
  })

  it('reads nested lepsiosAnalytics and top-level public keys', () => {
    const config = resolveAnalyticsConfig({
      umamiUrl: 'https://umami.example.com',
      umamiWebsiteId: 'site-1',
      lepsiosAnalytics: {
        glitchtipDsn: 'https://key@glitchtip.example.com/1',
        environment: 'prod',
        release: '1.2.3',
        tracesSampleRate: '0.25',
        enabled: true,
      },
    })

    expect(config.enabled).toBe(true)
    expect(config.umamiUrl).toBe('https://umami.example.com')
    expect(config.umamiWebsiteId).toBe('site-1')
    expect(config.glitchtipDsn).toBe('https://key@glitchtip.example.com/1')
    expect(config.environment).toBe('prod')
    expect(config.release).toBe('1.2.3')
    expect(config.tracesSampleRate).toBe(0.25)
    expect(isUmamiConfigured(config)).toBe(true)
    expect(isGlitchtipConfigured(config)).toBe(true)
  })

  it('enables itself when endpoints exist and enabled is omitted', () => {
    const config = resolveAnalyticsConfig({
      umamiUrl: 'https://umami.example.com',
      umamiWebsiteId: 'site-1',
    })
    expect(config.enabled).toBe(true)
  })

  it('stays off when enabled is false even with endpoints', () => {
    const config = resolveAnalyticsConfig({
      lepsiosAnalytics: {
        enabled: false,
        umamiUrl: 'https://umami.example.com',
        umamiWebsiteId: 'site-1',
        glitchtipDsn: 'https://key@glitchtip.example.com/1',
      },
    })
    expect(config.enabled).toBe(false)
    expect(isUmamiConfigured(config)).toBe(false)
    expect(isGlitchtipConfigured(config)).toBe(false)
  })
})
