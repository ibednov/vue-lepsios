import type { Plugin } from 'vue'
import type { Faro } from '@grafana/faro-web-sdk'
import { OtlpHttpTransport } from '@grafana/faro-transport-otlp-http'
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk'

export interface FaroPluginOptions {
  url: string
  app: string
  environment?: string
}

export interface FaroRouterLike {
  afterEach: (cb: (to: { path: string }) => void) => unknown
}

let faro: Faro | null = null

export const getFaro = (): Faro | null => faro

// ponytail: OTLP transport only — our collector exposes OTLP HTTP, not a Faro receiver.
export const initFaro = ({ url, app, environment = 'production' }: FaroPluginOptions): Faro | null => {
  const base = String(url || '').trim().replace(/\/+$/, '')
  if (!base || typeof window === 'undefined')
    return null
  return initializeFaro({
    url: base,
    app: { name: app, environment },
    instrumentations: getWebInstrumentations({ captureConsole: true }),
    transports: [new OtlpHttpTransport({ logsURL: `${base}/v1/logs` })],
  })
}

/** Empty url = silent no-op (faro stays null). */
export const createFaroPlugin = (options: FaroPluginOptions): Plugin => ({
  install() {
    faro = initFaro(options)
  },
})

export const trackPageViews = (router: FaroRouterLike): void => {
  router.afterEach((to) => {
    faro?.api.pushEvent('page_view', { path: to.path })
  })
}

/** Opaque user id only — never phone/email/name. */
export const setFaroUser = (id: string | null | undefined): void => {
  if (id)
    faro?.api.setUser({ id })
}
