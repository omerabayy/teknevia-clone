<script setup lang="ts">
const props = defineProps<{ modelValue?: boolean; label?: string; disabled?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-3 text-sm">
    <button type="button" role="switch" :aria-checked="!!modelValue" :disabled="disabled" :class="['relative h-6 w-11 rounded-full transition disabled:opacity-50', modelValue ? 'bg-[#0d1b6e]' : 'bg-gray-300']" @click="emit('update:modelValue', !props.modelValue)">
      <span :class="['absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', modelValue ? 'left-[22px]' : 'left-0.5']" />
    </button>
    <span v-if="label">{{ label }}</span>
  </label>
</template>
