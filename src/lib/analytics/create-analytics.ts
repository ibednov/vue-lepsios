import type { AnalyticsTrackData, ResolvedAnalyticsConfig } from './types'
import { getAnalyticsClientConfig, isUmamiConfigured } from './config'
import { isDoNotTrackEnabled } from './dnt'
import { trackUmamiEvent } from './umami'

export interface AnalyticsApi {
  track: (name: string, data?: AnalyticsTrackData) => void
  isEnabled: () => boolean
}

/**
 * Framework-light factory. Vue apps call `useAnalytics()` after the plugin is installed.
 */
export const createAnalytics = (
  getConfig: () => ResolvedAnalyticsConfig = getAnalyticsClientConfig,
): AnalyticsApi => ({
  track: (name: string, data?: AnalyticsTrackData) => {
    if (typeof window === 'undefined')
      return
    trackUmamiEvent(getConfig(), name, data)
  },
  isEnabled: () => {
    if (typeof window === 'undefined')
      return false
    return isUmamiConfigured(getConfig()) && !isDoNotTrackEnabled()
  },
})

/**
 * Track custom Umami events. No-op on the server, when config is empty, or when DNT is on.
 *
 * @example
 * const { track } = useAnalytics()
 * track('signup-button', { plan: 'newsletter' })
 */
export const useAnalytics = (): AnalyticsApi => createAnalytics()
