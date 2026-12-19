<script setup lang="ts">
import type { Review } from '~/types'
const props = defineProps<{ reviews: Review[] }>()
const auth = useAuthStore()
const ui = useUiStore()
const avg = computed(() => (props.reviews.length ? props.reviews.reduce((s, r) => s + r.rating, 0) / props.reviews.length : 0))
const dist = computed(() => [5, 4, 3, 2, 1].map((star) => {
  const count = props.reviews.filter((r) => Math.round(r.rating) === star).length
  return { star, count, pct: props.reviews.length ? (count / props.reviews.length) * 100 : 0 }
}))
function writeReview() {
  if (!auth.isAuthenticated) { ui.showToast('Yorum yazmak için giriş yapmalısınız.', 'warning'); return navigateTo('/auth/login') }
  ui.showToast('Yorum formu yakında aktif olacak.', 'info')
}
</script>

<template>
  <section>
    <div class="flex flex-col gap-6 rounded-xl bg-white p-5 shadow-card md:flex-row md:items-center">
      <div class="text-center">
        <p class="text-5xl font-extrabold text-[#0d1b6e]">{{ avg.toFixed(1) }}</p>
        <ARating :value="avg" size="lg" />
        <p class="text-sm text-gray-500">{{ reviews.length }} yorum</p>
      </div>
      <div class="flex-1 space-y-1">
        <div v-for="d in dist" :key="d.star" class="flex items-center gap-2 text-sm">
          <span class="w-6">{{ d.star }}★</span>
          <div class="h-2 flex-1 rounded-full bg-gray-100"><div class="h-2 rounded-full bg-amber-400" :style="{ width: `${d.pct}%` }" /></div>
          <span class="w-8 text-right text-gray-500">{{ d.count }}</span>
        </div>
      </div>
      <AButton variant="outline" @click="writeReview"><AIcon name="edit" :size="16" /> Yorum Yaz</AButton>
    </div>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <MReviewCard v-for="r in reviews" :key="r.id" :review="r" />
    </div>
    <p v-if="!reviews.length" class="mt-4 text-sm text-gray-500">Henüz yorum yapılmamış.</p>
  </section>
</template>
