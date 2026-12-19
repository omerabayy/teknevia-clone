<script setup lang="ts">
import type { Category, FilterParams, SelectOption } from '~/types'
const props = withDefaults(defineProps<{ categories: Category[]; locations: string[]; initial?: FilterParams }>(), { initial: () => ({}) })
const emit = defineEmits<{ 'filter-change': [filters: FilterParams] }>()

const selectedCats = ref<string[]>(props.initial.category ? props.initial.category.split(',') : [])
const selectedLocs = ref<string[]>(props.initial.location ? props.initial.location.split(',') : [])
const price = ref<{ min: number | null; max: number | null }>({ min: props.initial.minPrice ?? null, max: props.initial.maxPrice ?? null })
const capacity = ref(props.initial.capacity ? String(props.initial.capacity) : '')
const capacityOptions: SelectOption[] = [2, 6, 10, 15, 20, 30].map((n) => ({ label: `${n}+ kişi`, value: String(n) }))

const toggle = (list: string[], v: string, on: boolean) => (on ? [...list, v] : list.filter((x) => x !== v))

function apply() {
  emit('filter-change', {
    category: selectedCats.value.join(',') || undefined,
    location: selectedLocs.value.join(',') || undefined,
    minPrice: price.value.min ?? undefined,
    maxPrice: price.value.max ?? undefined,
    capacity: capacity.value ? Number(capacity.value) : undefined,
  })
}
function clear() {
  selectedCats.value = []
  selectedLocs.value = []
  price.value = { min: null, max: null }
  capacity.value = ''
  emit('filter-change', {})
}
</script>

<template>
  <aside class="space-y-6 rounded-xl bg-white p-5 shadow-card">
    <section>
      <h3 class="mb-2 font-semibold">Kategori</h3>
      <div class="flex flex-col gap-2">
        <ACheckbox v-for="c in categories" :key="c.id" :label="c.name" :model-value="selectedCats.includes(c.id)" @update:model-value="selectedCats = toggle(selectedCats, c.id, $event)" />
      </div>
    </section>
    <section>
      <h3 class="mb-2 font-semibold">Lokasyon</h3>
      <div class="flex max-h-48 flex-col gap-2 overflow-y-auto">
        <ACheckbox v-for="l in locations" :key="l" :label="l" :model-value="selectedLocs.includes(l)" @update:model-value="selectedLocs = toggle(selectedLocs, l, $event)" />
      </div>
    </section>
    <section>
      <h3 class="mb-2 font-semibold">Fiyat Aralığı</h3>
      <MPriceRange v-model="price" />
    </section>
    <section>
      <h3 class="mb-2 font-semibold">Kapasite</h3>
      <ASelect v-model="capacity" :options="capacityOptions" placeholder="Tümü" />
    </section>
    <div class="flex gap-2">
      <AButton block @click="apply">Uygula</AButton>
      <AButton variant="secondary" block @click="clear">Temizle</AButton>
    </div>
  </aside>
</template>
