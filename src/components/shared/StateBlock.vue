<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, type HTMLAttributes } from 'vue'
import { cn } from '../../lib/cn'
import { Button } from '../ui/button'

export type StateBlockVariant = 'empty' | 'error' | 'not-found' | 'forbidden'

interface Props {
  variant?: StateBlockVariant
  icon?: string
  title?: string
  description?: string
  retryLabel?: string
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'empty',
  icon: undefined,
  title: undefined,
  description: undefined,
  retryLabel: 'Повторить',
})

const emit = defineEmits<{
  retry: []
}>()

const defaultIcons: Record<StateBlockVariant, string> = {
  'empty': 'lucide:inbox',
  'error': 'lucide:alert-circle',
  'not-found': 'lucide:search-x',
  'forbidden': 'lucide:lock',
}

const resolvedIcon = computed(() => props.icon ?? defaultIcons[props.variant])
const isAlert = computed(() => props.variant === 'error' || props.variant === 'forbidden')
</script>

<template>
    <div
        :class="cn('flex flex-col items-center gap-3 rounded-3xl bg-lepsios-background px-6 py-12 text-center', props.class)"
        :data-state="variant"
        :role="isAlert ? 'alert' : undefined"
    >
        <slot name="icon">
            <Icon
                v-if="resolvedIcon"
                :name="resolvedIcon"
                class="size-10"
                :class="variant === 'error' ? 'text-destructive' : 'text-wishimi-icon-gray'"
            />
        </slot>
        <p
            v-if="title || $slots.title"
            class="text-base font-semibold text-accent-foreground"
        >
            <slot name="title">
                {{ title }}
            </slot>
        </p>
        <p
            v-if="description || $slots.description"
            class="text-sm text-muted-foreground"
        >
            <slot name="description">
                {{ description }}
            </slot>
        </p>
        <div
            v-if="$slots.action || variant === 'error'"
            class="mt-6 w-full max-w-xs mx-auto"
        >
            <slot name="action">
                <Button
                    v-if="variant === 'error'"
                    type="button"
                    variant="secondary"
                    size="sm"
                    data-testid="state-retry"
                    @click="emit('retry')"
                >
                    {{ retryLabel }}
                </Button>
            </slot>
        </div>
    </div>
</template>
