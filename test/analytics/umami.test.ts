/** @vitest-environment happy-dom */
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  canSendUmami,
  injectUmamiScript,
  resetAnalyticsClientConfig,
  resetUmamiPending,
  resolveUmamiHostUrl,
  resolveUmamiScriptSrc,
  trackUmamiEvent,
} from '../../src/lib/analytics'
import { resolveAnalyticsConfig } from '../../src/lib/analytics/config'

const enabledConfig = resolveAnalyticsConfig({
  umamiUrl: 'https://umami.example.com',
  umamiWebsiteId: 'site-1',
  enabled: true,
})

describe('umami helpers', () => {
  afterEach(() => {
    resetUmamiPending()
    resetAnalyticsClientConfig()
    vi.unstubAllGlobals()
    document.head.innerHTML = ''
    delete (window as Window & { umami?: unknown }).umami
  })

  it('builds script src and host from a site origin', () => {
    expect(resolveUmamiScriptSrc('https://umami.example.com/')).toBe('https://umami.example.com/script.js')
    expect(resolveUmamiHostUrl('https://umami.example.com/script.js')).toBe('https://umami.example.com')
  })

  it('does not inject or track when config is empty', () => {
    const empty = resolveAnalyticsConfig({})
    expect(canSendUmami(empty)).toBe(false)
    expect(injectUmamiScript(empty)).toBe(false)
    expect(trackUmamiEvent(empty, 'click')).toBe(false)
    expect(document.querySelector('script[data-lepsios-umami]')).toBeNull()
  })

  it('injects the tracker script with website id, host url and auto-track', () => {
    const injected = injectUmamiScript(enabledConfig, { autoTrack: true })
    expect(injected).toBe(true)
    const script = document.querySelector('script[data-lepsios-umami]') as HTMLScriptElement | null
    expect(script).not.toBeNull()
    expect(script?.src).toBe('https://umami.example.com/script.js')
    expect(script?.getAttribute('data-website-id')).toBe('site-1')
    expect(script?.getAttribute('data-host-url')).toBe('https://umami.example.com')
    expect(script?.getAttribute('data-auto-track')).toBe('true')
    expect(script?.getAttribute('data-do-not-track')).toBe('true')
    expect(script?.defer).toBe(true)
  })

  it('does not track when Do Not Track is enabled', () => {
    vi.stubGlobal('navigator', { doNotTrack: '1' })
    expect(canSendUmami(enabledConfig)).toBe(false)
    expect(trackUmamiEvent(enabledConfig, 'click')).toBe(false)
  })

  it('sends custom events through window.umami.track and scrubs payload PII', () => {
    const track = vi.fn()
    ;(window as Window & { umami: { track: typeof track } }).umami = { track }

    const sent = trackUmamiEvent(enabledConfig, 'signup-button', {
      plan: 'pro',
      email: 'ada@example.com',
    })

    expect(sent).toBe(true)
    expect(track).toHaveBeenCalledTimes(1)
    expect(track).toHaveBeenCalledWith('signup-button', { plan: 'pro' })
  })

  it('does not throw without window.umami', () => {
    expect(() => trackUmamiEvent(enabledConfig, 'click')).not.toThrow()
    expect(trackUmamiEvent(enabledConfig, 'click')).toBe(true)
  })
})
