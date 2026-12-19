<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const page = computed(() => Number(route.query.page ?? 1))
const { data, status } = await useBoatList('search', () => ({ q: q.value || undefined, page: page.value, limit: 12 }), '/search')
const onSearch = (term: string) => router.push({ query: term ? { q: term } : {} })
useSeoMeta({ title: () => (q.value ? `"${q.value}" için sonuçlar – Teknevia` : 'Tekne Ara – Teknevia'), robots: 'noindex' })
</script>

<template>
  <div>
    <section class="bg-gradient-to-r from-[#0d1b6e] to-[#1a3a8f] py-12">
      <div class="container-page max-w-3xl">
        <h1 class="mb-4 text-center text-3xl font-bold text-white">Hayalindeki tekneyi ara</h1>
        <div class="rounded-xl bg-white p-3"><MSearchBar :key="q" :initial="q" large @search="onSearch" /></div>
      </div>
    </section>
    <div class="container-page py-8">
      <p class="mb-4 text-gray-600"><template v-if="q"><strong>"{{ q }}"</strong> için </template><strong>{{ data?.total ?? 0 }}</strong> sonuç bulundu</p>
      <OBoatGrid :boats="data?.data ?? []" :is-loading="status === 'pending'" />
      <MPagination :current-page="page" :total-pages="data?.totalPages ?? 0" @page-change="router.push({ query: { ...route.query, page: String($event) } })" />
    </div>
  </div>
</template>
