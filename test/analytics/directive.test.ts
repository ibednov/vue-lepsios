import { describe, expect, it } from 'vitest'
import { createTrackDirective, resolveTrackBinding } from '../../src/lib/analytics/directive'

describe('resolveTrackBinding', () => {
  it('accepts an event name string', () => {
    expect(resolveTrackBinding('signup-button')).toEqual({ name: 'signup-button' })
    expect(resolveTrackBinding('  ')).toBeNull()
  })

  it('accepts { name, data }', () => {
    expect(resolveTrackBinding({ name: 'signup-button', data: { plan: 'pro' } })).toEqual({
      name: 'signup-button',
      data: { plan: 'pro' },
    })
    expect(resolveTrackBinding({ name: '' })).toBeNull()
    expect(createTrackDirective().getSSRProps?.({} as never)).toEqual({})
    expect(resolveTrackBinding(null)).toBeNull()
    expect(resolveTrackBinding(12)).toBeNull()
  })
})
