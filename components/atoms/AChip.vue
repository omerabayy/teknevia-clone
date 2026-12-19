<script setup lang="ts">
withDefaults(defineProps<{ label: string; variant?: 'blue' | 'gray'; closable?: boolean }>(), { variant: 'blue' })
defineEmits<{ close: [] }>()
</script>

<template>
  <span :class="['inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm', variant === 'blue' ? 'bg-blue-100 text-[#0d1b6e]' : 'bg-gray-100 text-gray-700']">
    {{ label }}
    <button v-if="closable" type="button" aria-label="Kaldır" class="rounded-full hover:bg-black/10" @click="$emit('close')"><AIcon name="x" :size="14" /></button>
  </span>
</template>
