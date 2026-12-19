<script setup lang="ts">
const props = withDefaults(defineProps<{ text: string; variant?: 'blue' | 'green' | 'gray' | 'red'; closable?: boolean }>(), { variant: 'gray' })
defineEmits<{ close: [] }>()
const cls = computed(() => ({ blue: 'bg-blue-50 text-blue-700 border-blue-200', green: 'bg-green-50 text-green-700 border-green-200', gray: 'bg-gray-50 text-gray-700 border-gray-200', red: 'bg-red-50 text-red-700 border-red-200' })[props.variant])
</script>

<template>
  <span :class="['inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium', cls]">
    {{ text }}
    <button v-if="closable" type="button" aria-label="Kaldır" class="hover:opacity-70" @click="$emit('close')"><AIcon name="x" :size="12" /></button>
  </span>
</template>
