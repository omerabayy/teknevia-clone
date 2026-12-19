<script setup lang="ts">
import type { Review } from '~/types'
const props = defineProps<{ review: Review }>()
const date = computed(() => new Date(props.review.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }))
</script>

<template>
  <article class="rounded-xl border border-gray-100 bg-white p-4">
    <div class="mb-2 flex items-center gap-3">
      <AAvatar :alt="review.userName" size="sm" />
      <div>
        <p class="text-sm font-semibold">{{ review.userName }}</p>
        <p class="text-xs text-gray-400">{{ date }}</p>
      </div>
      <ARating class="ml-auto" :value="review.rating" size="sm" />
    </div>
    <p v-if="review.boatName" class="mb-1 text-xs font-medium text-[#1a3a8f]">{{ review.boatName }}</p>
    <p class="text-sm text-gray-700">{{ review.comment }}</p>
  </article>
</template>
