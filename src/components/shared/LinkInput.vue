<script setup lang="ts">
import { computed } from 'vue'
import { Input } from '../ui/input'

interface Props {
  modelValue?: string
  variant?: 'wishimi' | 'default'
  placeholder?: string
  disabled?: boolean
  extract?: 'url' | 'none'
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'extracted', value: { url: string, text: string }): void
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  variant: 'default',
  extract: 'url',
  disabled: false,
})

const emit = defineEmits<Emits>()

/** Extract URL from text like "Title and description http://example.com" */
const extractUrlFromText = (text: string): { url: string, text: string } | null => {
  const urlRegex = /https?:\/\/[^\s]+/g
  const urls = text.match(urlRegex)
  
  if (!urls || urls.length === 0) {
    return null
  }
  
  // Use first URL found
  const url = urls[0]
  // Remove URL from text to get remaining text
  const remainingText = text.replace(url, '').trim()
  
  return { url, text: remainingText }
}

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  let value = target.value
  
  if (props.extract === 'url') {
    const extracted = extractUrlFromText(value)
    if (extracted) {
      value = extracted.url
      emit('extracted', { url: extracted.url, text: extracted.text })
    }
  }
  
  emit('update:modelValue', value)
}

const handlePaste = (e: ClipboardEvent) => {
  if (props.extract !== 'url' || !e.clipboardData) return
  
  const pasted = e.clipboardData.getData('text/plain')
  const extracted = extractUrlFromText(pasted)
  
  if (extracted) {
    e.preventDefault()
    emit('extracted', { url: extracted.url, text: extracted.text })
    emit('update:modelValue', extracted.url)
  }
}
</script>

<template>
  <Input
    :model-value="modelValue"
    :variant="variant"
    :placeholder="placeholder"
    :disabled="disabled"
    @input="handleInput"
    @paste="handlePaste"
  />
</template>
