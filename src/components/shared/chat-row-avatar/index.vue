<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar'
import { cn } from '../../../lib/cn'

interface ComponentProps {
  src?: string | null
  label?: string
  variant?: 'friend' | 'wish'
  badgeIcon?: string
  size?: number
}

const props = withDefaults(defineProps<ComponentProps>(), {
  src: null,
  label: '',
  variant: 'friend',
  badgeIcon: 'lucide:gift',
  size: 48,
})

const fallbackLetter = computed(() => props.label.trim().charAt(0).toUpperCase())
const loaded = ref(false)
const failed = ref(false)

watch(() => props.src, () => {
  loaded.value = false
  failed.value = false
})
</script>

<template>
    <div
        class="relative shrink-0"
        :style="{ width: `${size}px`, height: `${size}px` }"
    >
        <Avatar
            :class="cn('size-full rounded-2xl')"
        >
            <AvatarImage
                v-if="src && !failed"
                :src="src"
                :alt="label"
                @load="loaded = true"
                @error="failed = true"
            />
            <AvatarFallback class="rounded-2xl">
                <span
                    v-if="variant === 'friend' && fallbackLetter"
                    class="text-base font-semibold"
                >{{ fallbackLetter }}</span>
                <Icon
                    v-else
                    icon="lucide:gift"
                    :width="Math.round(size * 0.45)"
                />
            </AvatarFallback>
        </Avatar>
        <span
            v-if="variant === 'wish' && loaded"
            class="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-full bg-background text-foreground ring-1 ring-border"
        >
            <Icon
                :icon="badgeIcon"
                width="11"
            />
        </span>
    </div>
</template>
