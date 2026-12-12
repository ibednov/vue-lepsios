import type { Directive } from 'vue'
import type { TrackBinding } from './types'

declare module 'vue' {
  interface GlobalDirectives {
    vTrack: Directive<HTMLElement, TrackBinding>
  }
}

export {}
