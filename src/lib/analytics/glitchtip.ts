import type { LepsiosAnalyticsRouter, ResolvedAnalyticsConfig } from './types'
import { isGlitchtipConfigured } from './config'
import { scrubSentryEvent } from './pii'

type SentryLikeEvent = Record<string, unknown>

interface SentryVueModule {
  init: (options: Record<string, unknown>) => void
  browserTracingIntegration?: (options?: Record<string, unknown>) => unknown
}

interface GlitchtipInitOptions {
  app: unknown
  router?: LepsiosAnalyticsRouter
}

export const canInitGlitchtip = (config: ResolvedAnalyticsConfig): boolean => {
  if (typeof window === 'undefined')
    return false
  return isGlitchtipConfigured(config)
}

export const buildGlitchtipOptions = (
  config: ResolvedAnalyticsConfig,
  sentry: SentryVueModule,
  options: GlitchtipInitOptions,
): Record<string, unknown> => {
  const integrations: unknown[] = []
  if (config.tracesSampleRate > 0 && typeof sentry.browserTracingIntegration === 'function') {
    integrations.push(sentry.browserTracingIntegration(
      options.router ? { router: options.router } : {},
    ))
  }

  return {
    app: options.app,
    dsn: config.glitchtipDsn,
    environment: config.environment || undefined,
    release: config.release || undefined,
    tracesSampleRate: config.tracesSampleRate,
    sendDefaultPii: false,
    integrations,
    beforeSend: (event: SentryLikeEvent) => scrubSentryEvent(event),
  }
}

/**
 * Optional peer `@sentry/vue`. Missing package or server runtime is a silent no-op.
 */
export const initGlitchtip = async (
  config: ResolvedAnalyticsConfig,
  options: GlitchtipInitOptions,
): Promise<boolean> => {
  if (!canInitGlitchtip(config))
    return false

  try {
    const sentryModule = '@sentry/vue'
    const sentry = await import(/* @vite-ignore */ sentryModule) as SentryVueModule
    if (typeof sentry.init !== 'function')
      return false
    sentry.init(buildGlitchtipOptions(config, sentry, options))
    return true
  }
  catch {
    return false
  }
}
