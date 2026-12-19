<script setup lang="ts">
const catalog = useCatalogStore()
await useAsyncData('home-catalog', async () => {
  await Promise.all([catalog.fetchBanners(), catalog.fetchCategories(), catalog.fetchCampaigns()])
  return true
})
const { data: featured, status } = await useBoatList('featured-boats', () => ({ limit: 6 }))
const regions = [
  { name: 'İstanbul', q: 'İstanbul', img: 'https://picsum.photos/seed/tv-istanbul/600/400' },
  { name: 'Bodrum', q: 'Bodrum', img: 'https://picsum.photos/seed/tv-bodrum/600/400' },
  { name: 'Marmaris', q: 'Marmaris', img: 'https://picsum.photos/seed/tv-marmaris/600/400' },
  { name: 'Fethiye', q: 'Fethiye', img: 'https://picsum.photos/seed/tv-fethiye/600/400' },
  { name: 'Göcek', q: 'Göcek', img: 'https://picsum.photos/seed/tv-gocek/600/400' },
  { name: 'Antalya', q: 'Antalya', img: 'https://picsum.photos/seed/tv-antalya/600/400' },
]
const fmtDate = (d: string) => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })
useSeoMeta({
  title: "Teknevia - Türkiye'nin Tekne Kiralama Platformu",
  description: 'İstanbul, Bodrum, Fethiye ve daha fazlasında günlük tekne, yat ve gulet kiralama.',
  ogTitle: "Teknevia - Türkiye'nin Tekne Kiralama Platformu",
})
</script>

<template>
  <div>
    <OHeroCarousel :banners="catalog.banners" />
    <div class="container-page space-y-14 py-12">
      <section>
        <h2 class="section-title">Popüler Kategoriler</h2>
        <div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          <NuxtLink v-for="c in catalog.categories" :key="c.id" :to="{ path: '/boats', query: { category: c.id } }" class="group relative h-32 overflow-hidden rounded-xl">
            <img :src="c.image" :alt="c.name" class="h-full w-full object-cover transition group-hover:scale-105" loading="lazy">
            <div class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0d1b6e]/90 to-transparent p-3 text-white">
              <p class="font-semibold">{{ c.name }}</p><p class="text-xs text-blue-100">{{ c.boatCount }} tekne</p>
            </div>
          </NuxtLink>
        </div>
      </section>
      <section>
        <div class="flex items-center justify-between"><h2 class="section-title">Öne Çıkan Tekneler</h2><NuxtLink to="/boats" class="text-sm font-semibold text-[#1a3a8f]">Tümünü gör →</NuxtLink></div>
        <OBoatGrid :boats="featured?.data ?? []" :is-loading="status === 'pending'" />
      </section>
      <section v-if="catalog.campaigns.length">
        <h2 class="section-title">Aktif Kampanyalar</h2>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <NuxtLink v-for="c in catalog.campaigns" :key="c.id" :to="`/campaigns/${c.slug}`" class="overflow-hidden rounded-xl bg-white shadow-card hover:shadow-lg">
            <img :src="c.image" :alt="c.name" class="h-40 w-full object-cover" loading="lazy">
            <div class="p-4">
              <ABadge variant="red" :text="`%${c.discount} İndirim`" />
              <p class="mt-2 font-semibold">{{ c.name }}</p>
              <p class="text-xs text-gray-500">Son gün: {{ fmtDate(c.endsAt) }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>
      <section>
        <h2 class="section-title">Popüler Bölgeler</h2>
        <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
          <NuxtLink v-for="r in regions" :key="r.name" :to="{ path: '/search', query: { q: r.q } }" class="group relative h-40 overflow-hidden rounded-xl">
            <img :src="r.img" :alt="r.name" class="h-full w-full object-cover transition group-hover:scale-105" loading="lazy">
            <span class="absolute inset-0 flex items-center justify-center bg-black/30 text-xl font-bold text-white">{{ r.name }}</span>
          </NuxtLink>
        </div>
      </section>
    </div>
  </div>
</template>
