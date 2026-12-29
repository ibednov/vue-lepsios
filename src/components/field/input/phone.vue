<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed, defineAsyncComponent, ref } from 'vue'
import { cn } from '../../../lib/cn'
import type { FieldInputPhoneLanguage } from '../../../types/field'

const PhoneSelect = defineAsyncComponent(async () => {
  await import('alexbednov-phone-select/style.css')
  const phoneSelect = await import('alexbednov-phone-select/vue')
  return phoneSelect.PhoneSelect
})

type ClassValue = HTMLAttributes['class']

export interface PhoneInputOverflow {
  receivedDigits: number
  maxDigits: number
}

export interface FieldInputPhoneProps {
  class?: ClassValue
  defaultCountry?: string
  onlyCountries?: string[]
  favoritesCountries?: string[]
  lang?: FieldInputPhoneLanguage
  hideFavorites?: boolean
  dedupeFavorites?: boolean
  enableSearch?: boolean
  enableMask?: boolean
  selectPlaceholder?: string
  inputPlaceholder?: string
  disableCountryNameSelect?: boolean
  disableAutoParseNumber?: boolean
  /** Strip leading calling code when pasting full intl into national field (phone-select). */
  stripCountryCode?: boolean
  /** National field accepts digits only (phone-select). */
  digitsOnly?: boolean
  invalid?: boolean
  errorMessage?: string | null
  testId?: string
  dataTestid?: string
  selectClass?: ClassValue
  selectTriggerClass?: ClassValue
  selectValueClass?: ClassValue
  selectContentClass?: ClassValue
  selectItemClass?: ClassValue
  selectItemCountryClass?: ClassValue
  inputClass?: ClassValue
}

const props = withDefaults(defineProps<FieldInputPhoneProps>(), {
  hideFavorites: true,
  dedupeFavorites: true,
  enableSearch: true,
  enableMask: true,
  disableCountryNameSelect: true,
  disableAutoParseNumber: false,
  stripCountryCode: true,
  digitsOnly: true,
})

const modelValue = defineModel<string | null>({ default: '' })
// Show validation only after the user leaves the field (or a parent flags the
// field invalid without focus, e.g. on submit).
const touched = ref(false)
const showError = computed(() => touched.value && Boolean(props.errorMessage))
const emit = defineEmits<{
  'input-overflow': [value: PhoneInputOverflow]
}>()

// Match wishimi/text fields: fill only, no border, no focus ring/outline.
// phone-select ships shadcn defaults (border-input + focus-visible:ring-[3px]).
// !important needed: utility order in the built sheet can beat class-string order.
const fieldChromeOff = [
  '!border-0 !shadow-none outline-none !ring-0',
  'focus:!border-0 focus:!ring-0 focus:!shadow-none',
  'focus-visible:!border-0 focus-visible:!ring-0 focus-visible:!shadow-none',
  'dark:!bg-lepsios-field dark:hover:!bg-lepsios-field',
].join(' ')

const defaultSelectClass = 'w-[8.5rem] shrink-0'
const selectTriggerClass = [
  '!h-12 !min-h-12 !max-h-12 !w-[8.5rem] !min-w-[8.5rem] !rounded-2xl',
  '!bg-lepsios-field px-3 text-base',
  fieldChromeOff,
].join(' ')
const inputClass = [
  '!h-12 !min-h-12 !max-h-12 min-w-0 flex-1 !rounded-2xl',
  '!bg-lepsios-field px-4 text-base',
  fieldChromeOff,
].join(' ')

const resolvedSelectTriggerClass = () => cn(
  selectTriggerClass,
  props.invalid && touched.value && 'ring-1 ring-destructive/40',
  props.selectTriggerClass,
)

const resolvedInputClass = () => cn(
  inputClass,
  props.invalid && touched.value && 'ring-1 ring-destructive/40',
  props.inputClass,
)
</script>

<template>
  <div
    class="flex w-full flex-col gap-2"
    @focusout="touched = true"
  >
    <PhoneSelect
      v-model="modelValue"
      :class="cn('w-full gap-3', props.class)"
      :default-country="props.defaultCountry"
      :only-countries="props.onlyCountries"
      :favorites-countries="props.favoritesCountries"
      :lang="props.lang"
      :hide-favorites="props.hideFavorites"
      :dedupe-favorites="props.dedupeFavorites"
      :enable-search="props.enableSearch"
      :enable-mask="props.enableMask"
      :select-placeholder="props.selectPlaceholder"
      :input-placeholder="props.inputPlaceholder"
      :disable-country-name-select="props.disableCountryNameSelect"
      :disable-auto-parse-number="props.disableAutoParseNumber"
      :strip-country-code="props.stripCountryCode"
      :digits-only="props.digitsOnly"
      :select-class="cn(defaultSelectClass, props.selectClass)"
      :select-trigger-class="resolvedSelectTriggerClass()"
      :select-value-class="props.selectValueClass"
      :select-content-class="props.selectContentClass"
      :select-item-class="props.selectItemClass"
      :select-item-country-class="props.selectItemCountryClass"
      :input-class="resolvedInputClass()"
      :data-testid="props.testId ?? props.dataTestid"
      :aria-invalid="(props.invalid && touched) || undefined"
      @input-overflow="emit('input-overflow', $event)"
    />
    <p
      v-if="showError"
      class="m-0 text-sm font-medium text-destructive"
      role="alert"
    >
      {{ props.errorMessage }}
    </p>
  </div>
</template>
