<script setup lang="ts">
import type { SelectOption } from '~/types'
withDefaults(defineProps<{ modelValue?: string }>(), { modelValue: '' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const options: SelectOption[] = [
  { label: 'Önerilen', value: '' },
  { label: 'En Düşük Fiyat', value: 'price_asc' },
  { label: 'En Yüksek Fiyat', value: 'price_desc' },
  { label: 'En Yüksek Puan', value: 'rating' },
]
</script>

<template>
  <div class="w-48"><ASelect :model-value="modelValue" :options="options" @update:model-value="emit('update:modelValue', $event)" /></div>
</template>
