/** @vitest-environment happy-dom */
import type { App } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  LepsiosAnalytics,
  resetAnalyticsClientConfig,
  resetUmamiPending,
} from '../../src/lib/analytics'

describe('LepsiosAnalytics plugin', () => {
  afterEach(() => {
    resetUmamiPending()
    resetAnalyticsClientConfig()
    document.head.innerHTML = ''
    delete (window as Window & { umami?: unknown }).umami
    vi.restoreAllMocks()
  })

  const mockApp = (): App => {
    const directives = new Map<string, unknown>()
    return {
      directive: (name: string, definition?: unknown) => {
        if (definition !== undefined)
          directives.set(name, definition)
        return directives.get(name)
      },
    } as unknown as App
  }

  it('is a silent no-op when options are empty', () => {
    const app = mockApp()
    expect(() => LepsiosAnalytics.install?.(app, {})).not.toThrow()
    expect(document.querySelector('script[data-lepsios-umami]')).toBeNull()
  })

  it('registers v-track and injects Umami with data attributes', () => {
    const app = mockApp()
    LepsiosAnalytics.install?.(app, {
      umamiUrl: 'https://umami.example.com',
      umamiWebsiteId: 'site-1',
      enabled: true,
    })

    expect(app.directive('track')).toBeTruthy()
    const script = document.querySelector('script[data-lepsios-umami]') as HTMLScriptElement | null
    expect(script?.getAttribute('data-website-id')).toBe('site-1')
    expect(script?.getAttribute('data-host-url')).toBe('https://umami.example.com')
    expect(script?.getAttribute('data-auto-track')).toBe('true')
    expect(script?.getAttribute('data-do-not-track')).toBe('true')
  })

  it('records SPA navigations via the passed router afterEach', () => {
    const track = vi.fn()
    ;(window as Window & { umami: { track: typeof track } }).umami = { track }

    const hooks: Array<(to: { fullPath: string }) => unknown> = []
    const router = {
      currentRoute: { value: { fullPath: '/' } },
      afterEach: (guard: (to: { fullPath: string }) => unknown) => {
        hooks.push(guard)
      },
    }

    LepsiosAnalytics.install?.(mockApp(), {
      umamiUrl: 'https://umami.example.com',
      umamiWebsiteId: 'site-1',
      enabled: true,
      router,
    })

    expect(hooks).toHaveLength(1)
    hooks[0]({ fullPath: '/other' })
    expect(track).toHaveBeenCalledTimes(1)
    const updater = track.mock.calls[0][0] as (props: Record<string, unknown>) => Record<string, unknown>
    expect(updater({ hostname: 'example.com' })).toEqual({ hostname: 'example.com', url: '/other' })

    track.mockClear()
    hooks[0]({ fullPath: '/other' })
    expect(track).not.toHaveBeenCalled()
  })
})
