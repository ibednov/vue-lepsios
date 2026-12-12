import type { App, Plugin } from 'vue'
import type { LepsiosAnalyticsConfig, LepsiosAnalyticsRouter } from './types'
import { resolveAnalyticsConfig, setAnalyticsClientConfig } from './config'
import { createTrackDirective } from './directive'
import { isDoNotTrackEnabled } from './dnt'
import { initGlitchtip } from './glitchtip'
import { injectUmamiScript, trackUmamiPageview } from './umami'

export interface LepsiosAnalyticsVueOptions extends LepsiosAnalyticsConfig {
  autoTrack?: boolean
  router?: LepsiosAnalyticsRouter
}

const bindSpaPageviews = (
  config: ReturnType<typeof resolveAnalyticsConfig>,
  router: LepsiosAnalyticsRouter,
): void => {
  let lastTrackedPath = router.currentRoute.value.fullPath
  router.afterEach((to) => {
    const path = to.fullPath
    if (!path || path === lastTrackedPath)
      return
    lastTrackedPath = path
    trackUmamiPageview(config, path)
  })
}

const installAnalytics = (app: App, options: LepsiosAnalyticsVueOptions = {}): void => {
  const config = resolveAnalyticsConfig({}, options)
  setAnalyticsClientConfig(config)
  app.directive('track', createTrackDirective())

  if (typeof window === 'undefined' || !config.enabled)
    return

  if (!isDoNotTrackEnabled()) {
    injectUmamiScript(config, { autoTrack: options.autoTrack !== false })
    if (options.router)
      bindSpaPageviews(config, options.router)
  }

  void initGlitchtip(config, {
    app,
    router: options.router,
  })
}

/**
 * Vue plugin: `app.use(LepsiosAnalytics, options)`.
 * Empty config is a silent no-op. SSR-safe (no `window` on the server).
 */
export const LepsiosAnalytics: Plugin<LepsiosAnalyticsVueOptions> = {
  install(app: App, options: LepsiosAnalyticsVueOptions = {}) {
    installAnalytics(app, options)
  },
}

/**
 * Factory form: `app.use(createLepsiosAnalyticsPlugin(options))`.
 */
export const createLepsiosAnalyticsPlugin = (
  options: LepsiosAnalyticsVueOptions = {},
): Plugin => ({
  install(app: App) {
    installAnalytics(app, options)
  },
})
