<script setup lang="ts">
import type { ApiResponse, Boat, Brand } from '~/types'
const route = useRoute()
const { get } = useBoatsApi()
const { data } = await useAsyncData(`brand-${route.params.slug}`, async () => {
  try { return await get<{ data: Brand; boats: ApiResponse<Boat[]> }>(`/brands/${route.params.slug}`, { limit: 24 }) } catch { return null }
})
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Marka bulunamadı', fatal: true })
const brand = computed(() => data.value!.data)
useSeoMeta({ title: () => `${brand.value.name} Tekneleri – Teknevia`, description: () => brand.value.description })
</script>

<template>
  <div>
    <section class="bg-gradient-to-r from-[#0d1b6e] to-[#1a3a8f] py-12 text-white">
      <div class="container-page flex flex-col items-center gap-6 md:flex-row">
        <img :src="brand.logo" :alt="brand.name" class="h-24 w-24 rounded-full bg-white object-cover p-1">
        <div>
          <h1 class="text-3xl font-bold">{{ brand.name }}</h1>
          <p class="mt-2 max-w-2xl text-blue-100">{{ brand.description }}</p>
          <div class="mt-2 flex items-center gap-3 text-sm"><ARating :value="brand.rating" size="sm" /><span>{{ brand.boatCount }} tekne</span><span v-if="brand.location">· {{ brand.location }}</span></div>
        </div>
      </div>
    </section>
    <div class="container-page py-8">
      <MBreadcrumb :items="[{ label: 'Markalar' }, { label: brand.name }]" />
      <h2 class="section-title">{{ brand.name }} Tekneleri</h2>
      <OBoatGrid :boats="data?.boats.data ?? []" />
    </div>
  </div>
</template>
