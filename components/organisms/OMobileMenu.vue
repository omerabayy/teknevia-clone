<script setup lang="ts">
const ui = useUiStore()
const auth = useAuthStore()
const route = useRoute()
watch(() => route.fullPath, () => { ui.isMobileMenuOpen = false })
const nav = [['Tekne Kirala', '/boats'], ['Turlar', '/tours'], ['Organizasyonlar', '/boats?category=cat-6'], ['Konumlar', '/boats?q=Bodrum']]
const account = computed(() => (auth.isAuthenticated
  ? [['Profilim', '/account/profile'], ['Siparişlerim', '/account/orders'], ['Favorilerim', '/account/favorites']]
  : [['Giriş Yap', '/auth/login'], ['Kayıt Ol', '/auth/register']]))
</script>

<template>
  <div v-if="ui.isMobileMenuOpen" class="fixed inset-0 z-50 lg:hidden">
    <div class="absolute inset-0 bg-black/40" @click="ui.toggleMobileMenu()" />
    <aside class="absolute left-0 top-0 flex h-full w-72 flex-col bg-white p-5 shadow-xl">
      <div class="mb-6 flex items-center justify-between">
        <span class="text-xl font-extrabold text-[#0d1b6e]">teknevia</span>
        <button aria-label="Kapat" @click="ui.toggleMobileMenu()"><AIcon name="close" /></button>
      </div>
      <nav class="flex flex-col gap-1">
        <NuxtLink v-for="[l, to] in nav" :key="l" :to="to" class="rounded-lg px-3 py-2 font-medium hover:bg-blue-50">{{ l }}</NuxtLink>
      </nav>
      <ADivider text="Hesabım" />
      <nav class="flex flex-col gap-1">
        <NuxtLink v-for="[l, to] in account" :key="l" :to="to" class="rounded-lg px-3 py-2 hover:bg-blue-50">{{ l }}</NuxtLink>
      </nav>
    </aside>
  </div>
</template>
