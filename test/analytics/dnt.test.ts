import { describe, expect, it } from 'vitest'
import { isDoNotTrackEnabled } from '../../src/lib/analytics/dnt'

describe('isDoNotTrackEnabled', () => {
  it('is false without a navigator', () => {
    expect(isDoNotTrackEnabled({} as Window)).toBe(false)
    expect(isDoNotTrackEnabled(undefined)).toBe(false)
  })

  it('honours classic DNT and GPC', () => {
    expect(isDoNotTrackEnabled({
      navigator: { doNotTrack: '1' },
    } as Window)).toBe(true)

    expect(isDoNotTrackEnabled({
      navigator: { globalPrivacyControl: true },
    } as Window)).toBe(true)

    expect(isDoNotTrackEnabled({
      navigator: { doNotTrack: '0' },
    } as Window)).toBe(false)
  })
})
