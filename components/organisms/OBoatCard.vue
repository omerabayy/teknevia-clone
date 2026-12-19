<script setup lang="ts">
import type { Boat } from '~/types'
const props = withDefaults(defineProps<{ boat: Boat; to?: string; compact?: boolean }>(), { compact: false })
const auth = useAuthStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const link = computed(() => props.to ?? `/boats/${props.boat.slug}`)
const fav = computed(() => favorites.isFavorite(props.boat.id))
async function toggleFav() {
  if (!auth.isAuthenticated) {
    ui.showToast('Favorilere eklemek için giriş yapın.', 'warning')
    return navigateTo('/auth/login')
  }
  await favorites.toggleFavorite(props.boat.id)
  ui.showToast(fav.value ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı', 'success')
}
</script>

<template>
  <article class="group overflow-hidden rounded-xl bg-white shadow-card transition hover:shadow-lg">
    <div class="relative">
      <NuxtLink :to="link"><img :src="boat.images[0]" :alt="boat.name" loading="lazy" :class="['w-full object-cover transition group-hover:scale-105', compact ? 'h-40' : 'h-52']"></NuxtLink>
      <button class="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-red-500 shadow" :aria-label="fav ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="toggleFav">
        <AIcon :name="fav ? 'heart-filled' : 'heart'" :size="18" />
      </button>
      <ABadge v-if="boat.isInstantBookable" variant="green" class="absolute left-3 top-3" text="Anında Rezervasyon" />
    </div>
    <NuxtLink :to="link" class="block p-4">
      <h3 class="truncate font-semibold text-gray-900">{{ boat.name }}</h3>
      <p class="mt-1 flex items-center gap-1 text-sm text-gray-500"><AIcon name="map-pin" :size="14" /> {{ boat.location }}</p>
      <ARating class="mt-1" :value="boat.rating" :count="boat.reviewCount" size="sm" />
      <div class="mt-2"><MBoatPrice :boat="boat" size="sm" /></div>
    </NuxtLink>
  </article>
</template>
