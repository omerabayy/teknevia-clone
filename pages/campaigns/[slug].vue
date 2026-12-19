<script setup lang="ts">
import type { ApiResponse, Boat, Campaign } from '~/types'
const route = useRoute()
const { get } = useBoatsApi()
const { data } = await useAsyncData(`campaign-${route.params.slug}`, async () => {
  try { return await get<{ data: Campaign; boats: ApiResponse<Boat[]> }>(`/campaigns/${route.params.slug}`, { limit: 24 }) } catch { return null }
})
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
const campaign = computed(() => data.value!.data)
const endsAt = computed(() => new Date(campaign.value.endsAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }))
useSeoMeta({ title: () => `${campaign.value.name} – Teknevia Kampanyaları`, description: () => campaign.value.description ?? campaign.value.name })
</script>

<template>
  <div>
    <section class="relative h-64 overflow-hidden">
      <img :src="campaign.image" :alt="campaign.name" class="h-full w-full object-cover">
      <div class="absolute inset-0 flex items-center bg-[#0d1b6e]/70">
        <div class="container-page text-white">
          <ABadge variant="red" size="md" :text="`%${campaign.discount} İndirim`" />
          <h1 class="mt-3 text-3xl font-bold md:text-4xl">{{ campaign.name }}</h1>
          <p class="mt-2 flex items-center gap-2 text-blue-100"><AIcon name="clock" :size="16" /> Son gün: {{ endsAt }}</p>
        </div>
      </div>
    </section>
    <div class="container-page py-8">
      <MBreadcrumb :items="[{ label: 'Kampanyalar' }, { label: campaign.name }]" />
      <p v-if="campaign.description" class="mb-6 text-gray-700">{{ campaign.description }}</p>
      <h2 class="section-title">Kampanyalı Tekneler</h2>
      <OBoatGrid :boats="data?.boats.data ?? []" />
    </div>
  </div>
</template>
