<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'
defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="mb-4 flex flex-wrap items-center gap-1 text-sm text-gray-500">
    <NuxtLink to="/" class="hover:text-[#0d1b6e]">Ana Sayfa</NuxtLink>
    <template v-for="(item, i) in items" :key="i">
      <span>/</span>
      <NuxtLink v-if="item.to" :to="item.to" class="hover:text-[#0d1b6e]">{{ item.label }}</NuxtLink>
      <span v-else class="font-medium text-gray-800">{{ item.label }}</span>
    </template>
  </nav>
</template>
