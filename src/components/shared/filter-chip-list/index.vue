<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../lib/cn'


interface ComponentProps {
  wrap?: boolean
  fullWidth?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<ComponentProps>(), {
  wrap: false,
  fullWidth: true,
})
</script>

<template>
    <div
        :class="cn(
            'flex gap-2',
            props.wrap
                ? 'flex-wrap'
                : 'overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            !props.fullWidth && 'w-fit max-w-full',
            props.class,
        )"
    >
        <slot />
    </div>
</template>
