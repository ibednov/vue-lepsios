type DntNavigator = Navigator & {
  doNotTrack?: string | null
  msDoNotTrack?: string | null
  globalPrivacyControl?: boolean
}

type DntWindow = Window & {
  doNotTrack?: string | number | boolean | null
  navigator?: DntNavigator
}

const isPositiveDnt = (value: unknown): boolean =>
  value === true || value === 1 || value === '1' || value === 'yes'

/**
 * SSR-safe: never touches window/navigator unless they exist.
 * Honours classic DNT and Global Privacy Control.
 */
export const isDoNotTrackEnabled = (
  globalObject: DntWindow | undefined = typeof globalThis === 'undefined'
    ? undefined
    : globalThis as DntWindow,
): boolean => {
  if (!globalObject)
    return false

  const nav = globalObject.navigator
  if (!nav)
    return false

  if (nav.globalPrivacyControl === true)
    return true

  return isPositiveDnt(nav.doNotTrack)
    || isPositiveDnt(nav.msDoNotTrack)
    || isPositiveDnt(globalObject.doNotTrack)
}
