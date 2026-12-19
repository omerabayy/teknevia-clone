<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue?: string
    label?: string
    min?: string
    max?: string
    error?: string
  }>(),
  { modelValue: '', label: 'Tarih', max: '2030-12-31' }
)
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const today = new Date().toISOString().slice(0, 10)
</script>

<template>
  <AInput
    type="date"
    :label="label"
    :model-value="modelValue"
    :min="min ?? today"
    :max="max"
    :error="error"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>