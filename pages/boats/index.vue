<script setup lang="ts">
import type { FilterParams } from '~/types'
const route = useRoute()
const router = useRouter()
const catalog = useCatalogStore()
const showFilters = ref(false)

const str = (v: unknown) => (typeof v === 'string' && v ? v : undefined)
const num = (v: unknown) => (typeof v === 'string' && v ? Number(v) : undefined)
// Route query => FilterParams
const filters = computed<FilterParams>(() => ({
  category: str(route.query.category),
  location: str(route.query.location),
  brand: str(route.query.brand),
  q: str(route.query.q),
  minPrice: num(route.query.minPrice),
  maxPrice: num(route.query.maxPrice),
  capacity: num(route.query.capacity),
  sort: str(route.query.sort),
  page: num(route.query.page) ?? 1,
  limit: 12,
}))

await useAsyncData('boat-filter-meta', async () => { await catalog.fetchCategories(); return true })
const { get } = useBoatsApi()
const { data: locData } = await useAsyncData('locations', async () => {
  try { return (await get<{ data: { name: string; count: number }[] }>('/locations')).data.map((l) => l.name) } catch { return [] as string[] }
}, { default: () => [] as string[] })
const { data, status } = await useBoatList('boats-list', () => filters.value)

function updateQuery(patch: Partial<FilterParams>, resetPage = true) {
  const next: Record<string, string> = {}
  const merged: FilterParams = { ...filters.value, ...patch, ...(resetPage ? { page: 1 } : {}) }
  for (const [k, v] of Object.entries(merged)) if (v !== undefined && v !== '' && k !== 'limit' && !(k === 'page' && v === 1)) next[k] = String(v)
  router.push({ query: next })
}
function onFilter(f: FilterParams) {
  showFilters.value = false
  updateQuery({ category: f.category, location: f.location, minPrice: f.minPrice, maxPrice: f.maxPrice, capacity: f.capacity })
}
useSeoMeta({ title: 'Kiralık Tekneler – Teknevia', description: 'Yüzlerce kiralık tekne, yat ve gulet arasından filtreleyerek seçim yapın.' })
</script>

<template>
  <div class="container-page py-8">
    <MBreadcrumb :items="[{ label: 'Tekne Kirala' }]" />
    <h1 class="text-3xl font-bold text-[#0d1b6e]">Kiralık Tekneler</h1>
    <div class="my-4 flex flex-wrap items-center gap-3">
      <p class="text-sm text-gray-600"><strong>{{ data?.total ?? 0 }}</strong> tekne bulundu</p>
      <MSortSelect class="ml-auto" :model-value="filters.sort ?? ''" @update:model-value="updateQuery({ sort: $event || undefined })" />
      <AButton variant="secondary" class="lg:hidden" @click="showFilters = !showFilters"><AIcon name="filter" :size="16" /> Filtrele</AButton>
    </div>
    <div class="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div :class="[showFilters ? 'block' : 'hidden', 'lg:block']">
        <OFilterSidebar :key="route.fullPath" :categories="catalog.categories" :locations="locData" :initial="filters" @filter-change="onFilter" />
      </div>
      <div>
        <OBoatGrid :boats="data?.data ?? []" :is-loading="status === 'pending'" />
        <MPagination :current-page="filters.page ?? 1" :total-pages="data?.totalPages ?? 0" @page-change="updateQuery({ page: $event }, false)" />
      </div>
    </div>
  </div>
</template>
