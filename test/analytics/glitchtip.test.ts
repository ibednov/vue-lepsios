import { describe, expect, it, vi } from 'vitest'
import { resolveAnalyticsConfig } from '../../src/lib/analytics/config'
import { buildGlitchtipOptions, canInitGlitchtip } from '../../src/lib/analytics/glitchtip'

describe('glitchtip', () => {
  it('does not init without a DSN', () => {
    expect(canInitGlitchtip(resolveAnalyticsConfig({}))).toBe(false)
  })

  it('scrubs PII in beforeSend and keeps sendDefaultPii off', () => {
    const config = resolveAnalyticsConfig({
      glitchtipDsn: 'https://key@glitchtip.example.com/1',
      environment: 'test',
      release: '0.0.0-test',
      tracesSampleRate: 0.5,
      enabled: true,
    })

    const browserTracingIntegration = vi.fn(() => ({ name: 'BrowserTracing' }))
    const options = buildGlitchtipOptions(
      config,
      { init: vi.fn(), browserTracingIntegration },
      { app: { name: 'vue' }, router: { name: 'router' } as never },
    )

    expect(options.dsn).toBe('https://key@glitchtip.example.com/1')
    expect(options.environment).toBe('test')
    expect(options.release).toBe('0.0.0-test')
    expect(options.tracesSampleRate).toBe(0.5)
    expect(options.sendDefaultPii).toBe(false)
    expect(browserTracingIntegration).toHaveBeenCalledWith({ router: { name: 'router' } })

    const beforeSend = options.beforeSend as (event: Record<string, unknown>) => Record<string, unknown>
    const sent = beforeSend({
      message: 'fail ada@example.com',
      user: { email: 'ada@example.com', ip_address: '8.8.8.8' },
    })
    expect(sent.user).toBeUndefined()
    expect(sent.message).toBe('fail [redacted-email]')
  })
})
