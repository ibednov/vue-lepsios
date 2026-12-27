<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { HTMLAttributes } from 'vue'
import { cn } from '../../lib/cn'

interface Props {
  icon?: string
  title?: string
  description?: string
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  icon: undefined,
  title: undefined,
  description: undefined,
})
</script>

<template>
    <div
        :class="cn('flex flex-col items-center gap-3 rounded-3xl bg-lepsios-background px-6 py-12 text-center', props.class)"
    >
        <slot name="icon">
            <Icon
                v-if="icon"
                :name="icon"
                class="size-10 text-wishimi-icon-gray"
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
            v-if="$slots.action"
            class="mt-2"
        >
            <slot name="action" />
        </div>
    </div>
</template>
