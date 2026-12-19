<script setup lang="ts">
import type { ApiResponse, Boat, SelectOption, Tour } from '~/types'
const route = useRoute()
const router = useRouter()
const { get } = useBoatsApi()
const location = computed(() => (typeof route.query.location === 'string' ? route.query.location : ''))
const duration = computed(() => (typeof route.query.duration === 'string' ? route.query.duration : ''))
const page = computed(() => Number(route.query.page ?? 1))

const { data, status } = await useAsyncData('tours', async () => {
  try { return await get<ApiResponse<Tour[]>>('/tours', { location: location.value || undefined, duration: duration.value || undefined, page: page.value }) } catch { return { data: [] as Tour[], total: 0, totalPages: 0 } }
}, { watch: [location, duration, page] })

// Tur verisini OBoatCard'ın beklediği Boat yapısına uyarlar
const asBoats = computed<Boat[]>(() => (data.value?.data ?? []).map((t) => ({ ...t, categoryId: 'cat-7', brandId: '', capacity: 0, features: [], isFeatured: false, tourDuration: t.duration })))
const locationOptions: SelectOption[] = ['İstanbul Boğazı', 'Bodrum', 'Marmaris', 'Fethiye', 'Göcek', 'Kaş', 'Antalya'].map((l) => ({ label: l, value: l }))
const durationOptions: SelectOption[] = ['2 saat', '3 saat', '4 saat', '6 saat', 'Tam gün'].map((d) => ({ label: d, value: d }))
const setQuery = (patch: Record<string, string>) => {
  const q: Record<string, string> = { location: location.value, duration: duration.value, ...patch }
  router.push({ query: Object.fromEntries(Object.entries(q).filter(([, v]) => v)) })
}
useSeoMeta({ title: 'Tekne Turları – Teknevia', description: 'Boğaz turları, koy turları ve gün batımı turları.' })
</script>

<template>
  <div class="container-page py-8">
    <MBreadcrumb :items="[{ label: 'Tekne Turları' }]" />
    <h1 class="text-3xl font-bold text-[#0d1b6e]">Tekne Turları</h1>
    <div class="my-4 grid gap-3 sm:grid-cols-3">
      <ASelect :model-value="location" :options="locationOptions" placeholder="Tüm lokasyonlar" @update:model-value="setQuery({ location: $event, page: '' })" />
      <ASelect :model-value="duration" :options="durationOptions" placeholder="Tüm süreler" @update:model-value="setQuery({ duration: $event, page: '' })" />
      <p class="self-center text-sm text-gray-600">{{ data?.total ?? 0 }} tur bulundu</p>
    </div>
    <div v-if="status !== 'pending' && asBoats.length" class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      <div v-for="t in asBoats" :key="t.id" class="relative">
        <OBoatCard :boat="t" :to="`/search?q=${encodeURIComponent(t.name)}`" />
        <ABadge variant="blue" class="absolute bottom-24 right-3" :text="t.tourDuration" />
      </div>
    </div>
    <OBoatGrid v-else :boats="[]" :is-loading="status === 'pending'" empty-text="Tur bulunamadı" />
    <MPagination :current-page="page" :total-pages="data?.totalPages ?? 0" @page-change="setQuery({ page: String($event) })" />
  </div>
</template>
