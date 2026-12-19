<script setup lang="ts">
withDefaults(defineProps<{ orientation?: 'horizontal' | 'vertical'; text?: string }>(), { orientation: 'horizontal' })
</script>

<template>
  <span v-if="orientation === 'vertical'" class="mx-2 inline-block h-full min-h-[1em] w-px bg-gray-200" />
  <div v-else-if="text" class="my-4 flex items-center gap-3 text-xs text-gray-400"><span class="h-px flex-1 bg-gray-200" />{{ text }}<span class="h-px flex-1 bg-gray-200" /></div>
  <hr v-else class="my-4 border-gray-200">
</template>
