<script setup lang="ts">
const auth = useAuthStore()
const cart = useCartStore()
const ui = useUiStore()
const router = useRouter()
const locationsOpen = ref(false)
const locations = ['İstanbul', 'Bodrum', 'Marmaris', 'Fethiye', 'Göcek', 'Antalya']
const onSearch = (q: string) => router.push({ path: '/search', query: q ? { q } : {} })
</script>

<template>
  <header class="sticky top-0 z-40 bg-white shadow">
    <div class="container-page flex items-center gap-4 py-3">
      <button class="lg:hidden" aria-label="Menü" @click="ui.toggleMobileMenu()"><AIcon name="menu" :size="24" /></button>
      <NuxtLink to="/" class="text-2xl font-extrabold tracking-tight text-[#0d1b6e]">teknevia</NuxtLink>
      <div class="mx-4 hidden flex-1 md:block"><MSearchBar @search="onSearch" /></div>
      <div class="ml-auto flex items-center gap-3">
        <NuxtLink :to="auth.isAuthenticated ? '/account/favorites' : '/auth/login'" aria-label="Favoriler" class="text-gray-700 hover:text-[#0d1b6e]"><AIcon name="heart" :size="22" /></NuxtLink>
        <button class="relative text-gray-700 hover:text-[#0d1b6e]" aria-label="Sepet" @click="ui.toggleMiniCart()">
          <AIcon name="cart" :size="22" />
          <ABadge v-if="cart.itemCount" variant="red" class="absolute -right-3 -top-2" :text="String(cart.itemCount)" />
        </button>
        <NuxtLink v-if="auth.isAuthenticated" to="/account/profile" class="flex items-center gap-2 text-sm font-medium">
          <AAvatar :alt="auth.currentUser?.displayName" size="sm" /><span class="hidden lg:inline">{{ auth.currentUser?.displayName }}</span>
        </NuxtLink>
        <NuxtLink v-else to="/auth/login" class="flex items-center gap-1 text-sm font-semibold text-[#0d1b6e]"><AIcon name="user" :size="20" /><span class="hidden sm:inline">Giriş Yap</span></NuxtLink>
      </div>
    </div>
    <nav class="hidden border-t border-gray-100 lg:block">
      <div class="container-page flex items-center gap-8 py-2 text-sm font-medium text-gray-700">
        <NuxtLink to="/boats" class="hover:text-[#0d1b6e]">Tekne Kirala</NuxtLink>
        <NuxtLink to="/tours" class="hover:text-[#0d1b6e]">Tekne Turları</NuxtLink>
        <NuxtLink to="/boats?category=cat-6" class="hover:text-[#0d1b6e]">Organizasyonlar</NuxtLink>
        <div class="relative" @mouseenter="locationsOpen = true" @mouseleave="locationsOpen = false">
          <button class="flex items-center gap-1 hover:text-[#0d1b6e]" @click="locationsOpen = !locationsOpen">Konumlar <AIcon name="chevron-down" :size="16" /></button>
          <div v-if="locationsOpen" class="absolute left-0 top-full z-50 w-48 rounded-lg bg-white py-2 shadow-lg">
            <NuxtLink v-for="l in locations" :key="l" :to="{ path: '/boats', query: { q: l } }" class="block px-4 py-2 hover:bg-blue-50">{{ l }}</NuxtLink>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>
