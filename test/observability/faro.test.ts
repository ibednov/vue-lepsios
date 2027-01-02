/** @vitest-environment happy-dom */
import { afterEach, describe, expect, it } from 'vitest'
import {
  createFaroPlugin,
  getFaro,
  initFaro,
  trackPageViews,
} from '../../src/lib/observability/faro'

describe('faro plugin', () => {
  afterEach(() => {
    createFaroPlugin({ url: '', app: 'test' }).install?.({} as never)
  })

  it('is a no-op when url is empty', () => {
    expect(initFaro({ url: '', app: 'test' })).toBeNull()
    expect(initFaro({ url: '   ', app: 'test' })).toBeNull()
  })

  it('installs silently with empty url and tracks nothing', () => {
    expect(() => createFaroPlugin({ url: '', app: 'test' }).install?.({} as never)).not.toThrow()
    expect(getFaro()).toBeNull()
    expect(() => trackPageViews({ afterEach: () => undefined })).not.toThrow()
  })
})
