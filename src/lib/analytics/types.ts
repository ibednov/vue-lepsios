export interface LepsiosAnalyticsConfig {
  umamiUrl?: string
  umamiWebsiteId?: string
  glitchtipDsn?: string
  environment?: string
  release?: string
  tracesSampleRate?: number | string
  enabled?: boolean | string
}

export interface ResolvedAnalyticsConfig {
  umamiUrl: string
  umamiWebsiteId: string
  glitchtipDsn: string
  environment: string
  release: string
  tracesSampleRate: number
  enabled: boolean
}

export interface AnalyticsTrackData {
  [key: string]: unknown
}

export type TrackBinding = string | { name: string, data?: AnalyticsTrackData }

export interface UmamiTracker {
  track: {
    (eventName: string, data?: AnalyticsTrackData): void
    (payload?: Record<string, unknown> | ((props: Record<string, unknown>) => Record<string, unknown>)): void
  }
}

export interface AnalyticsPublicRuntime {
  lepsiosAnalytics?: LepsiosAnalyticsConfig
  umamiUrl?: string
  umamiWebsiteId?: string
  glitchtipDsn?: string
  environment?: string
  release?: string
  tracesSampleRate?: number | string
  enabled?: boolean | string
}

export interface LepsiosAnalyticsRouter {
  currentRoute: { value: { fullPath: string } }
  afterEach: (guard: (to: { fullPath: string }) => unknown) => unknown
}
