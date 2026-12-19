<script setup lang="ts">
defineProps<{ modelValue?: boolean; label?: string; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <label :class="['inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700', { 'cursor-not-allowed opacity-50': disabled }]">
    <input type="checkbox" class="h-4 w-4 rounded border-gray-300 accent-[#0d1b6e]" :checked="modelValue" :disabled="disabled" @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)">
    <span v-if="label">{{ label }}</span>
    <slot />
  </label>
</template>
