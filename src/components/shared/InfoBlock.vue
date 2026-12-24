<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { cn } from '../../lib/cn'

interface Props {
  /** Iconify name; blank hides the icon column. */
  icon?: string
  /** Visual tone — both render with the same radius/border/icon-column layout. */
  tone?: 'info' | 'muted'
  class?: string
}

withDefaults(defineProps<Props>(), {
  icon: 'lucide:info',
  tone: 'info',
  class: '',
})
</script>

<template>
    <div
        :class="cn(
            'grid grid-cols-[32px_minmax(0,1fr)] items-start gap-x-4 rounded-2xl border px-4 py-3 text-sm leading-relaxed',
            tone === 'info' ? 'border-border/60 bg-muted/60 text-foreground' : 'border-transparent bg-muted/60 text-muted-foreground',
            props.class,
        )"
    >
        <Icon
            v-if="icon"
            :name="icon"
            class="col-start-1 row-start-1 mt-0.5 shrink-0"
            size="18"
        />
        <div class="col-start-2 row-start-1">
            <slot />
        </div>
    </div>
</template>
