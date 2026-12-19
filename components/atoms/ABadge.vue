<script setup lang="ts">
const props = withDefaults(defineProps<{ text?: string; variant?: 'blue' | 'green' | 'red' | 'gray' | 'orange' | 'yellow'; size?: 'sm' | 'md' }>(), { variant: 'blue', size: 'sm' })
const cls = computed(() => ({ blue: 'bg-blue-100 text-blue-800', green: 'bg-green-100 text-green-800', red: 'bg-red-100 text-red-700', gray: 'bg-gray-100 text-gray-700', orange: 'bg-orange-100 text-orange-700', yellow: 'bg-yellow-100 text-yellow-800' })[props.variant])
</script>

<template>
  <span :class="['inline-flex items-center rounded-full font-semibold', cls, size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm']"><slot>{{ text }}</slot></span>
</template>
