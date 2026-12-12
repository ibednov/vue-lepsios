import type { Directive } from 'vue'
import type { AnalyticsTrackData, TrackBinding } from './types'
import { getAnalyticsClientConfig } from './config'
import { trackUmamiEvent } from './umami'

const clickHandlers = new WeakMap<HTMLElement, EventListener>()

export const resolveTrackBinding = (value: unknown): { name: string, data?: AnalyticsTrackData } | null => {
  if (typeof value === 'string') {
    const name = value.trim()
    return name ? { name } : null
  }

  if (value && typeof value === 'object' && 'name' in value) {
    const name = typeof (value as { name?: unknown }).name === 'string'
      ? (value as { name: string }).name.trim()
      : ''
    if (!name)
      return null
    const data = (value as { data?: AnalyticsTrackData }).data
    return { name, data }
  }

  return null
}

export const createTrackDirective = (
  track: (name: string, data?: AnalyticsTrackData) => void = (name, data) => {
    trackUmamiEvent(getAnalyticsClientConfig(), name, data)
  },
): Directive<HTMLElement, TrackBinding> => {
  const bind = (el: HTMLElement, value: unknown) => {
    const existing = clickHandlers.get(el)
    if (existing)
      el.removeEventListener('click', existing)

    const handler: EventListener = () => {
      const resolved = resolveTrackBinding(value)
      if (!resolved)
        return
      track(resolved.name, resolved.data)
    }

    clickHandlers.set(el, handler)
    el.addEventListener('click', handler)
  }

  return {
    getSSRProps() {
      return {}
    },
    mounted(el, binding) {
      bind(el, binding.value)
    },
    updated(el, binding) {
      bind(el, binding.value)
    },
    unmounted(el) {
      const existing = clickHandlers.get(el)
      if (existing)
        el.removeEventListener('click', existing)
      clickHandlers.delete(el)
    },
  }
}

export const vTrack = createTrackDirective()
