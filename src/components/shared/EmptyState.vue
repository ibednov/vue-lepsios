<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import StateBlock from './StateBlock.vue'

interface Props {
  icon?: string
  title?: string
  description?: string
  class?: HTMLAttributes['class']
}

defineProps<Props>()
</script>

<template>
    <StateBlock
        variant="empty"
        :icon="icon"
        :title="title"
        :description="description"
        :class="class"
    >
        <template
            v-for="(_, name) in $slots"
            #[name]="slotProps"
        >
            <slot
                :name="name"
                v-bind="slotProps"
            />
        </template>
    </StateBlock>
</template>
