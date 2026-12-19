<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}>(), { variant: 'primary', size: 'md', type: 'button', disabled: false, loading: false, block: false })
defineEmits<{ click: [e: MouseEvent] }>()
const variantClass = computed(() => ({
  primary: 'bg-[#0d1b6e] text-white hover:bg-[#1a3a8f]',
  secondary: 'bg-white text-[#0d1b6e] border border-gray-200 hover:bg-gray-50',
  outline: 'border-2 border-[#0d1b6e] text-[#0d1b6e] hover:bg-[#0d1b6e] hover:text-white',
  ghost: 'bg-transparent text-[#0d1b6e] hover:bg-blue-50',
})[props.variant])
const sizeClass = computed(() => ({ sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2.5 text-sm', lg: 'px-6 py-3 text-base' })[props.size])
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50', variantClass, sizeClass, { 'w-full': block }]"
    @click="$emit('click', $event)"
  >
    <ASpinner v-if="loading" size="sm" :color="variant === 'primary' ? 'white' : 'blue'" />
    <slot />
  </button>
</template>
