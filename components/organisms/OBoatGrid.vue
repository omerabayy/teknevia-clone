<script setup lang="ts">
import type { Boat } from '~/types'
withDefaults(defineProps<{ boats: Boat[]; isLoading?: boolean; compact?: boolean; emptyText?: string }>(), { isLoading: false, compact: false, emptyText: 'Tekne bulunamadı' })
</script>

<template>
  <div v-if="isLoading" :class="['grid gap-6', compact ? 'sm:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-2 xl:grid-cols-3']">
    <div v-for="n in 6" :key="n" class="animate-pulse overflow-hidden rounded-xl bg-white shadow-card">
      <div class="h-48 bg-gray-200" />
      <div class="space-y-2 p-4"><div class="h-4 w-3/4 rounded bg-gray-200" /><div class="h-3 w-1/2 rounded bg-gray-200" /><div class="h-4 w-1/3 rounded bg-gray-200" /></div>
    </div>
  </div>
  <div v-else-if="!boats.length" class="flex flex-col items-center rounded-xl bg-white py-16 text-center text-gray-500">
    <svg width="120" height="80" viewBox="0 0 120 80" aria-hidden="true"><path d="M10 50h100l-15 20H25z" fill="#dbeafe" /><path d="M60 10v40M60 12l30 34H60z" fill="#93c5fd" stroke="#1a3a8f" stroke-width="2" /><path d="M0 75q15-6 30 0t30 0 30 0 30 0" stroke="#3b82f6" fill="none" stroke-width="3" /></svg>
    <p class="mt-4 text-lg font-semibold text-gray-700">{{ emptyText }}</p>
    <p class="text-sm">Filtreleri değiştirerek tekrar deneyin.</p>
  </div>
  <div v-else :class="['grid gap-6', compact ? 'sm:grid-cols-2 xl:grid-cols-4' : 'md:grid-cols-2 xl:grid-cols-3']">
    <OBoatCard v-for="b in boats" :key="b.id" :boat="b" :compact="compact" />
  </div>
</template>
