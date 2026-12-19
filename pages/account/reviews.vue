<script setup lang="ts">
import type { ApiResponse, Review } from '~/types'
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Yorumlarım – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const { get } = useBoatsApi()
const reviews = ref<Review[]>([])
// Mock: API'den örnek yorumlar alınıp oturumdaki kullanıcıya atanır (demo)
onMounted(async () => {
  try {
    const res = await get<ApiResponse<Review[]>>('/boats/boat-1/reviews', { limit: 3 })
    reviews.value = res.data.map((r) => ({ ...r, userName: auth.currentUser?.displayName ?? r.userName, boatName: r.boatName ?? 'Tekne' }))
  } catch { reviews.value = [] }
})
</script>

<template>
  <div>
    <h1 class="mb-6 text-2xl font-bold text-[#0d1b6e]">Yorumlarım</h1>
    <p v-if="!reviews.length" class="rounded-xl bg-white p-10 text-center text-gray-500 shadow-card">Henüz yorum yazmadınız.</p>
    <div class="grid gap-4 md:grid-cols-2"><MReviewCard v-for="r in reviews" :key="r.id" :review="r" /></div>
  </div>
</template>
