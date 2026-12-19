<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue?: string; rows?: number; placeholder?: string; error?: string; label?: string; maxlength?: number; required?: boolean }>(), { modelValue: '', rows: 4 })
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const id = `ta-${useId()}`
</script>

<template>
  <div class="w-full">
    <ALabel v-if="label" :text="label" :required="required" :for="id" />
    <textarea
      :id="id"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :class="['w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus:ring-2', error ? 'border-red-500 focus:ring-red-200' : 'border-gray-300 focus:border-[#3b82f6] focus:ring-blue-100']"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <div class="flex justify-between">
      <AErrorMessage :message="error" />
      <span v-if="maxlength" class="ml-auto mt-1 text-xs text-gray-400">{{ props.modelValue.length }}/{{ maxlength }}</span>
    </div>
  </div>
</template>
