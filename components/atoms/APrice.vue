<script setup lang="ts">
const props = withDefaults(defineProps<{ amount: number; currency?: string; originalPrice?: number; size?: 'sm' | 'md' | 'lg'; suffix?: string }>(), { currency: 'TRY', size: 'md' })
const fmt = (n: number) => n.toLocaleString('tr-TR', { style: 'currency', currency: props.currency, maximumFractionDigits: 0 })
const discount = computed(() => (props.originalPrice && props.originalPrice > props.amount ? Math.round((1 - props.amount / props.originalPrice) * 100) : 0))
const sizeClass = computed(() => ({ sm: 'text-sm', md: 'text-lg', lg: 'text-2xl' })[props.size])
</script>

<template>
  <div class="flex flex-wrap items-baseline gap-2">
    <span :class="['font-bold text-[#0d1b6e]', sizeClass]">{{ fmt(amount) }}</span>
    <span v-if="suffix" class="text-xs text-gray-500">{{ suffix }}</span>
    <template v-if="discount">
      <span class="text-sm text-gray-400 line-through">{{ fmt(originalPrice ?? 0) }}</span>
      <span class="rounded bg-red-100 px-1.5 text-xs font-semibold text-red-600">%{{ discount }}</span>
    </template>
  </div>
</template>
