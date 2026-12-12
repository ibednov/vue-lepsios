import './vue-shims'

export {
  asBoolean,
  asNumber,
  asString,
  getAnalyticsClientConfig,
  isGlitchtipConfigured,
  isUmamiConfigured,
  resetAnalyticsClientConfig,
  resolveAnalyticsConfig,
  setAnalyticsClientConfig,
} from './config'
export { createAnalytics, useAnalytics } from './create-analytics'
export type { AnalyticsApi } from './create-analytics'
export { createTrackDirective, resolveTrackBinding, vTrack } from './directive'
export { isDoNotTrackEnabled } from './dnt'
export { buildGlitchtipOptions, canInitGlitchtip, initGlitchtip } from './glitchtip'
export { scrubPii, scrubSentryEvent } from './pii'
export type {
  AnalyticsPublicRuntime,
  AnalyticsTrackData,
  LepsiosAnalyticsConfig,
  LepsiosAnalyticsRouter,
  ResolvedAnalyticsConfig,
  TrackBinding,
  UmamiTracker,
} from './types'
export {
  canSendUmami,
  injectUmamiScript,
  resetUmamiPending,
  resolveUmamiHostUrl,
  resolveUmamiScriptSrc,
  trackUmamiEvent,
  trackUmamiPageview,
} from './umami'
export { createLepsiosAnalyticsPlugin, LepsiosAnalytics } from './vue-plugin'
export type { LepsiosAnalyticsVueOptions } from './vue-plugin'
