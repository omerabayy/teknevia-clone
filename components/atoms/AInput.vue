<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string | number
  type?: string
  placeholder?: string
  error?: string
  label?: string
  required?: boolean
  disabled?: boolean
  id?: string
  min?: string | number
  max?: string | number
}>(), { modelValue: '', type: 'text' })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const autoId = useId()
const inputId = computed(() => props.id ?? `in-${autoId}`)
</script>

<template>
  <div class="w-full">
    <ALabel v-if="label" :text="label" :required="required" :for="inputId" />
    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :min="min"
      :max="max"
      :class="['w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:ring-2 disabled:bg-gray-100', error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-[#3b82f6] focus:ring-blue-100']"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
    <AErrorMessage :message="error" />
  </div>
</template>
