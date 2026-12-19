<script setup lang="ts">
export interface PriceRangeValue { min: number | null; max: number | null }
const props = defineProps<{ modelValue: PriceRangeValue }>()
const emit = defineEmits<{ 'update:modelValue': [value: PriceRangeValue] }>()
const toNum = (v: string) => (v === '' ? null : Number(v))
</script>

<template>
  <div class="flex items-center gap-2">
    <AInput type="number" placeholder="En az ₺" :model-value="modelValue.min ?? ''" @update:model-value="emit('update:modelValue', { ...props.modelValue, min: toNum($event) })" />
    <span class="text-gray-400">–</span>
    <AInput type="number" placeholder="En çok ₺" :model-value="modelValue.max ?? ''" @update:model-value="emit('update:modelValue', { ...props.modelValue, max: toNum($event) })" />
  </div>
</template>
