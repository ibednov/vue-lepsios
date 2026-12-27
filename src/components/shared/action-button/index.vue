<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Icon } from '@iconify/vue'
import { Button } from '../../ui/button'

/** One primary CTA for forms/sheets: full width, h-14, centered label, optional spinner. */
interface Props {
  variant?: 'default' | 'destructive' | 'secondary' | 'outline'
  type?: 'button' | 'submit'
  loading?: boolean
  disabled?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  type: 'button',
  loading: false,
  disabled: false,
})
</script>

<template>
    <Button
        :type="props.type"
        :variant="props.variant"
        size="big"
        text-align="center"
        :disabled="props.disabled || props.loading"
        :aria-busy="props.loading || undefined"
        :class="props.class"
    >
        <Icon
            v-if="props.loading"
            icon="lucide:loader-2"
            class="size-5 animate-spin"
        />
        <slot />
    </Button>
</template>
