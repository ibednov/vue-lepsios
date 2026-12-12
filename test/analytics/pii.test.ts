import { describe, expect, it } from 'vitest'
import { scrubPii, scrubSentryEvent } from '../../src/lib/analytics/pii'

describe('scrubPii', () => {
  it('drops email, ip and user keys and redacts values in strings', () => {
    const scrubbed = scrubPii({
      action: 'signup',
      email: 'ada@example.com',
      user: { id: '1', email: 'ada@example.com' },
      ip: '10.0.0.1',
      ipAddress: '10.0.0.1',
      note: 'contact ada@example.com from 10.0.0.1',
      nested: { userId: 'abc', plan: 'pro' },
    })

    expect(scrubbed).toEqual({
      action: 'signup',
      note: 'contact [redacted-email] from [redacted-ip]',
      nested: { plan: 'pro' },
    })
  })

  it('does not throw on cyclic structures', () => {
    const cyclic: Record<string, unknown> = { ok: true }
    cyclic.self = cyclic
    expect(() => scrubPii(cyclic)).not.toThrow()
  })
})

describe('scrubSentryEvent', () => {
  it('removes user data and forwarding headers', () => {
    const event = scrubSentryEvent({
      message: 'boom from ada@example.com',
      user: { email: 'ada@example.com', ip_address: '1.1.1.1', username: 'ada' },
      request: {
        url: '/api',
        ip: '1.1.1.1',
        cookies: 'session=1',
        headers: {
          'X-Forwarded-For': '1.1.1.1',
          'Cookie': 'session=1',
          'Content-Type': 'application/json',
        },
      },
    })

    expect(event.user).toBeUndefined()
    expect(event.message).toBe('boom from [redacted-email]')
    expect(event.request).toMatchObject({
      url: '/api',
      headers: { 'Content-Type': 'application/json' },
    })
    expect(event.request).not.toHaveProperty('ip')
    expect(event.request).not.toHaveProperty('cookies')
  })
})
