<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg'; color?: 'white' | 'blue' | 'gray' }>(), { size: 'md', color: 'blue' })
const sizeClass = computed(() => ({ sm: 'h-4 w-4 border-2', md: 'h-6 w-6 border-2', lg: 'h-10 w-10 border-4' })[props.size])
const colorClass = computed(() => ({ white: 'border-white/40 border-t-white', blue: 'border-blue-200 border-t-[#1a3a8f]', gray: 'border-gray-200 border-t-gray-500' })[props.color])
</script>

<template>
  <span role="status" aria-label="Yükleniyor" :class="['inline-block animate-spin rounded-full', sizeClass, colorClass]" />
</template>
