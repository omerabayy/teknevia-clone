<script setup lang="ts">
defineProps<{ label: string; error?: string; required?: boolean }>()
</script>

<template>
  <div class="mb-4">
    <ALabel :text="label" :required="required" />
    <slot />
    <AErrorMessage :message="error" />
  </div>
</template>
