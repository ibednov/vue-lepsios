<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar'

interface ComponentProps {
  title: string
  subtitle?: string
  image?: string | null
}

withDefaults(defineProps<ComponentProps>(), {
  subtitle: '',
  image: null,
})
</script>

<template>
    <div class="flex items-center gap-3">
        <Avatar class="size-10 shrink-0">
            <AvatarImage
                v-if="image"
                :src="image"
                :alt="title"
            />
            <AvatarFallback>
                {{ title.trim().charAt(0).toUpperCase() || '?' }}
            </AvatarFallback>
        </Avatar>
        <div class="min-w-0 flex-1">
            <div class="truncate text-base font-semibold">
                <slot name="title">
                    {{ title }}
                </slot>
            </div>
            <div
                v-if="subtitle"
                class="truncate text-sm text-muted-foreground"
            >
                {{ subtitle }}
            </div>
        </div>
        <slot name="action" />
    </div>
</template>
