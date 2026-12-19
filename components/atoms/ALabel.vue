<script setup lang="ts">
defineProps<{ text: string; required?: boolean; for?: string }>()
</script>

<template>
  <label :for="$props.for" class="mb-1 block text-sm font-medium text-gray-700">
    {{ text }}<span v-if="required" class="ml-0.5 text-red-500">*</span>
  </label>
</template>
