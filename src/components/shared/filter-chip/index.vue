<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/cn'


interface ComponentProps {
  label: string
  icon?: string
  active?: boolean
  badge?: number
  badgeTestId?: string
  loading?: boolean
  disabled?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ComponentProps>(), {
  active: false,
  loading: false,
  disabled: false,
})

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
    <button
        type="button"
        :disabled="disabled || loading"
        :aria-busy="loading || undefined"
        :class="cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
            active
                ? 'bg-accent-foreground/20 text-accent-foreground'
                : 'bg-accent-foreground/10 text-muted-foreground',
            (disabled || loading) && 'pointer-events-none opacity-50',
            props.class,
        )"
        @click="emit('click')"
    >
        <Icon
            v-if="loading"
            icon="lucide:loader-2"
            width="14"
            class="animate-spin"
        />
        <Icon
            v-else-if="icon"
            :icon="icon"
            width="14"
        />
        {{ label }}
        <span
            v-if="badge !== undefined && badge !== null"
            :data-testid="badgeTestId"
            class="inline-flex min-w-4 items-center justify-center rounded-full bg-accent-foreground/15 px-1.5 text-[11px] font-semibold leading-4"
        >{{ badge > 99 ? '99+' : badge }}</span>
    </button>
</template>
