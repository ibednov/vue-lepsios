<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { Badge } from '../../ui/badge'
import { Tabs, TabsList, TabsTrigger } from '../../ui/tabs'

export interface SegmentTab {
  value: string
  label: string
  icon?: string
  badge?: number
  testId?: string
  badgeTestId?: string
}

defineProps<{
  items: SegmentTab[]
  defaultValue?: string
}>()

const modelValue = defineModel<string>({ required: true })
</script>

<template>
    <Tabs
        v-model="modelValue"
        :default-value="defaultValue"
        class="gap-4"
    >
        <TabsList variant="pill">
            <TabsTrigger
                v-for="item in items"
                :key="item.value"
                :value="item.value"
                variant="pill"
                :class="item.badge != null ? 'gap-2' : undefined"
                :data-testid="item.testId"
            >
                <Icon
                    v-if="item.icon"
                    :icon="item.icon"
                    width="14"
                    class="size-3.5"
                />
                {{ item.label }}
                <Badge
                    v-if="item.badge != null"
                    class="rounded-full px-1 font-mono tabular-nums text-center min-w-4 h-4"
                    :data-testid="item.badgeTestId"
                >
                    {{ item.badge > 99 ? '99+' : item.badge }}
                </Badge>
            </TabsTrigger>
        </TabsList>
        <slot />
    </Tabs>
</template>
