import type { AnalyticsPublicRuntime, LepsiosAnalyticsConfig, ResolvedAnalyticsConfig } from './types'

const EMPTY_CONFIG: ResolvedAnalyticsConfig = {
  umamiUrl: '',
  umamiWebsiteId: '',
  glitchtipDsn: '',
  environment: '',
  release: '',
  tracesSampleRate: 0,
  enabled: false,
}

let clientConfig: ResolvedAnalyticsConfig = EMPTY_CONFIG

export const asString = (value: unknown): string =>
  typeof value === 'string' ? value.trim() : value == null ? '' : String(value).trim()

export const asBoolean = (value: unknown, fallback = false): boolean => {
  if (value === true || value === 'true' || value === '1')
    return true
  if (value === false || value === 'false' || value === '0')
    return false
  if (value === '' || value == null)
    return fallback
  return fallback
}

export const asNumber = (value: unknown, fallback = 0): number => {
  if (typeof value === 'number' && Number.isFinite(value))
    return value
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed))
      return parsed
  }
  return fallback
}

const pick = (
  nested: LepsiosAnalyticsConfig | undefined,
  publicRuntime: AnalyticsPublicRuntime,
  key: keyof LepsiosAnalyticsConfig,
): unknown => nested?.[key] ?? publicRuntime[key as keyof AnalyticsPublicRuntime]

export const resolveAnalyticsConfig = (
  publicRuntime: AnalyticsPublicRuntime | undefined,
  moduleOptions?: LepsiosAnalyticsConfig,
): ResolvedAnalyticsConfig => {
  const source = publicRuntime ?? {}
  const nested = source.lepsiosAnalytics ?? moduleOptions ?? {}

  const umamiUrl = asString(pick(nested, source, 'umamiUrl') ?? moduleOptions?.umamiUrl)
  const umamiWebsiteId = asString(pick(nested, source, 'umamiWebsiteId') ?? moduleOptions?.umamiWebsiteId)
  const glitchtipDsn = asString(pick(nested, source, 'glitchtipDsn') ?? moduleOptions?.glitchtipDsn)
  const environment = asString(pick(nested, source, 'environment') ?? moduleOptions?.environment)
  const release = asString(pick(nested, source, 'release') ?? moduleOptions?.release)
  const tracesSampleRate = asNumber(
    pick(nested, source, 'tracesSampleRate') ?? moduleOptions?.tracesSampleRate,
    0,
  )

  const enabledRaw = pick(nested, source, 'enabled') ?? moduleOptions?.enabled
  const hasAnyEndpoint = Boolean(umamiUrl || umamiWebsiteId || glitchtipDsn)
  const enabled = asBoolean(enabledRaw, hasAnyEndpoint)

  return {
    umamiUrl,
    umamiWebsiteId,
    glitchtipDsn,
    environment,
    release,
    tracesSampleRate,
    enabled,
  }
}

export const isUmamiConfigured = (config: ResolvedAnalyticsConfig): boolean =>
  config.enabled && Boolean(config.umamiUrl) && Boolean(config.umamiWebsiteId)

export const isGlitchtipConfigured = (config: ResolvedAnalyticsConfig): boolean =>
  config.enabled && Boolean(config.glitchtipDsn)

export const setAnalyticsClientConfig = (config: ResolvedAnalyticsConfig): void => {
  clientConfig = config
}

export const getAnalyticsClientConfig = (): ResolvedAnalyticsConfig => clientConfig

export const resetAnalyticsClientConfig = (): void => {
  clientConfig = EMPTY_CONFIG
}
