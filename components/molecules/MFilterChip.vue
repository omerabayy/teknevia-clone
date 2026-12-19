<script setup lang="ts">
defineProps<{ label: string; value: string }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <AChip :label="`${label}: ${value}`" closable @close="$emit('remove')" />
</template>
