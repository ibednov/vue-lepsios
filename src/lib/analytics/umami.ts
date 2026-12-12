import type { AnalyticsTrackData, ResolvedAnalyticsConfig, UmamiTracker } from './types'
import { isUmamiConfigured } from './config'
import { isDoNotTrackEnabled } from './dnt'
import { scrubPii } from './pii'

type UmamiWindow = Window & {
  umami?: UmamiTracker
}

const SCRIPT_ATTR = 'data-lepsios-umami'
const READY_WAIT_MS = 10_000
const READY_POLL_MS = 50

const pendingCalls: Array<() => void> = []
let waitingForTracker = false

export const resetUmamiPending = (): void => {
  pendingCalls.splice(0)
  waitingForTracker = false
}

const getUmamiWindow = (): UmamiWindow | undefined =>
  typeof window === 'undefined' ? undefined : window as UmamiWindow

const getTracker = (): UmamiTracker | undefined => {
  const tracker = getUmamiWindow()?.umami
  if (!tracker || typeof tracker.track !== 'function')
    return undefined
  return tracker
}

const flushPending = (): void => {
  if (!getTracker())
    return
  const queued = pendingCalls.splice(0)
  for (const call of queued)
    call()
}

const waitForTracker = (): void => {
  if (waitingForTracker)
    return
  waitingForTracker = true
  const startedAt = Date.now()

  const poll = (): void => {
    if (getTracker()) {
      waitingForTracker = false
      flushPending()
      return
    }
    if (Date.now() - startedAt > READY_WAIT_MS) {
      waitingForTracker = false
      pendingCalls.splice(0)
      return
    }
    setTimeout(poll, READY_POLL_MS)
  }

  setTimeout(poll, READY_POLL_MS)
}

const enqueueOrRun = (call: () => void): boolean => {
  if (getTracker()) {
    call()
    return true
  }
  pendingCalls.push(call)
  waitForTracker()
  return true
}

export const resolveUmamiScriptSrc = (umamiUrl: string): string => {
  const trimmed = umamiUrl.trim().replace(/\/+$/, '')
  if (!trimmed)
    return ''
  if (trimmed.endsWith('.js'))
    return trimmed
  return `${trimmed}/script.js`
}

export const resolveUmamiHostUrl = (umamiUrl: string): string => {
  const trimmed = umamiUrl.trim()
  if (!trimmed)
    return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.origin
  }
  catch {
    return trimmed.replace(/\/script\.js$/i, '').replace(/\/+$/, '')
  }
}

export const canSendUmami = (config: ResolvedAnalyticsConfig): boolean => {
  if (typeof window === 'undefined')
    return false
  if (!isUmamiConfigured(config))
    return false
  if (isDoNotTrackEnabled())
    return false
  return true
}

export const injectUmamiScript = (
  config: ResolvedAnalyticsConfig,
  options: { autoTrack?: boolean } = {},
): boolean => {
  if (!canSendUmami(config))
    return false
  if (typeof document === 'undefined')
    return false
  if (document.querySelector(`script[${SCRIPT_ATTR}]`))
    return true

  const src = resolveUmamiScriptSrc(config.umamiUrl)
  const hostUrl = resolveUmamiHostUrl(config.umamiUrl)
  if (!src || !hostUrl)
    return false

  const autoTrack = options.autoTrack !== false

  const el = document.createElement('script')
  el.defer = true
  el.src = src
  el.setAttribute(SCRIPT_ATTR, 'true')
  el.setAttribute('data-website-id', config.umamiWebsiteId)
  el.setAttribute('data-host-url', hostUrl)
  el.setAttribute('data-auto-track', autoTrack ? 'true' : 'false')
  el.setAttribute('data-do-not-track', 'true')
  el.addEventListener('load', flushPending)
  try {
    document.head.appendChild(el)
  }
  catch {
    return false
  }
  waitForTracker()
  return true
}

export const trackUmamiEvent = (
  config: ResolvedAnalyticsConfig,
  name: string,
  data?: AnalyticsTrackData,
): boolean => {
  if (!name || typeof name !== 'string')
    return false
  if (!canSendUmami(config))
    return false

  const payload = data ? scrubPii(data) : undefined
  return enqueueOrRun(() => {
    getTracker()?.track(name, payload)
  })
}

export const trackUmamiPageview = (
  config: ResolvedAnalyticsConfig,
  url?: string,
): boolean => {
  if (!canSendUmami(config))
    return false

  return enqueueOrRun(() => {
    const tracker = getTracker()
    if (!tracker)
      return
    if (url) {
      tracker.track((props: Record<string, unknown>) => ({
        ...props,
        url,
      }))
      return
    }
    tracker.track()
  })
}
