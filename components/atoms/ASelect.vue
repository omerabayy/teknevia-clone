<script setup lang="ts">
import type { SelectOption } from '~/types'
withDefaults(defineProps<{ modelValue?: string | number; options: SelectOption[]; placeholder?: string; error?: string; disabled?: boolean; label?: string }>(), { modelValue: '' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="w-full">
    <ALabel v-if="label" :text="label" />
    <select
      :value="modelValue"
      :disabled="disabled"
      :class="['w-full rounded-lg border bg-white px-3 py-2.5 text-sm outline-none focus:ring-2 disabled:bg-gray-100', error ? 'border-red-500' : 'border-gray-300 focus:ring-blue-100']"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <AErrorMessage :message="error" />
  </div>
</template>
