<script setup lang="ts">
interface ComponentProps {
  count: number
  testId?: string
}

const props = withDefaults(defineProps<ComponentProps>(), {
  testId: 'chat-unread-badge',
})
</script>

<template>
    <span
        :data-testid="props.testId"
        class="inline-flex min-w-5 items-center justify-center rounded-full bg-accent-foreground px-1.5 py-0.5 text-xs font-semibold leading-none text-background"
    >{{ props.count > 99 ? '99+' : props.count }}</span>
</template>
