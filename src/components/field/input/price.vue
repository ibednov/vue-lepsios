<script setup lang="ts">
import { computed, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { FieldOption } from '../../../types/field'
import { CURRENCY_FIELD_OPTIONS, currencySelectOptions, DEFAULT_CURRENCY, visibleCurrencyOption } from '../../../utils/params/currency'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../../ui/input-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../../ui/select'
import { Label } from '../../ui/label'

interface Props {
  placeholder?: string
  id?: string
  class?: string
  options?: FieldOption[]
  invalidNumberText?: string
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '0.00',
  id: 'price-input',
  class: '',
  options: () => CURRENCY_FIELD_OPTIONS,
})

const modelValue = defineModel<number | null>('modelValue', { default: null })
const currency = defineModel<string | null>('currency', { default: DEFAULT_CURRENCY })

const priceError = ref<string | null>(null)

const currencyValue = computed({
  get: () => currency.value || DEFAULT_CURRENCY,
  set: (value: string) => {
    if (!value) {
      return
    }
    currency.value = value
  },
})

const currencyOptions = computed(() => currencySelectOptions(currencyValue.value, props.options))

const selectedCurrency = computed(() => visibleCurrencyOption(currencyValue.value, currencyOptions.value))

const handleInput = (val: string | number | undefined) => {
  if (val === '' || val === null || val === undefined) {
    priceError.value = null
    modelValue.value = null
    return
  }

  const numValue = typeof val === 'string' ? Number.parseFloat(val) : val
  if (!Number.isNaN(numValue) && val !== '') {
    priceError.value = null
    modelValue.value = numValue
  }
  else {
    priceError.value = props.invalidNumberText ?? null
    modelValue.value = null
  }
}
</script>

<template>
  <div class="flex flex-col gap-1">
    <InputGroup :class="[props.class, 'shadow-none']">
      <InputGroupInput
        :id="props.id"
        :model-value="modelValue ?? ''"
        type="text"
        inputmode="decimal"
        :placeholder="props.placeholder"
        :class="[priceError ? 'border-red-500' : '', 'shadow-none']"
        @update:model-value="handleInput"
      />
      <InputGroupAddon
        align="inline-end"
        class="px-0"
      >
        <Select
          v-model="currencyValue"
          :modal="false"
        >
          <SelectTrigger class="h-9 min-w-22 cursor-pointer border-0 bg-transparent shadow-none focus:ring-0">
            <SelectValue>
              <div
                v-if="selectedCurrency"
                class="flex items-center gap-1.5"
              >
                <Icon
                  v-if="selectedCurrency.icon"
                  :icon="selectedCurrency.icon"
                  class="size-4 shrink-0"
                />
                <span class="text-sm font-medium">
                  {{ selectedCurrency.value }}
                </span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem
                v-for="option in currencyOptions"
                :key="String(option.value)"
                :value="String(option.value)"
              >
                <div class="flex items-center gap-2">
                  <Icon
                    v-if="option.icon"
                    :icon="option.icon"
                    class="size-4 shrink-0"
                  />
                  <span>{{ option.value }}</span>
                </div>
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </InputGroupAddon>
    </InputGroup>
    <Label
      v-if="priceError"
      class="text-xs text-red-500"
    >
      {{ priceError }}
    </Label>
  </div>
</template>
