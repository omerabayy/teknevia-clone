<script setup lang="ts">
import type { Boat } from '~/types'
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Favorilerim – Teknevia', robots: 'noindex' })
const favorites = useFavoritesStore()
const { get } = useBoatsApi()
const boats = ref<Boat[]>([])
const loading = ref(true)
watch(() => [...favorites.boatIds], async (ids) => {
  loading.value = true
  const results = await Promise.all(ids.map(async (id) => {
    try { return (await get<{ data: Boat }>(`/boats/${id}`)).data } catch { return null }
  }))
  boats.value = results.filter((b): b is Boat => b !== null)
  loading.value = false
}, { immediate: true })
</script>

<template>
  <div>
    <h1 class="mb-6 text-2xl font-bold text-[#0d1b6e]">Favorilerim</h1>
    <OBoatGrid :boats="boats" :is-loading="loading" compact empty-text="Henüz favori tekneniz yok" />
  </div>
</template>
