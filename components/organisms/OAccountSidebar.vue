<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()
const links = [
  { label: 'Profilim', to: '/account/profile', icon: 'user' },
  { label: 'Siparişlerim', to: '/account/orders', icon: 'cart' },
  { label: 'Adreslerim', to: '/account/addresses', icon: 'map-pin' },
  { label: 'Favorilerim', to: '/account/favorites', icon: 'heart' },
  { label: 'Yorumlarım', to: '/account/reviews', icon: 'star' },
]
const isActive = (to: string) => route.path === to || route.path.startsWith(`${to}/`)
async function logout() { await auth.logout(); await navigateTo('/') }
</script>

<template>
  <aside class="rounded-xl bg-white p-5 shadow-card">
    <div class="mb-4 flex items-center gap-3">
      <AAvatar :src="auth.currentUser?.photoURL" :alt="auth.currentUser?.displayName ?? 'Kullanıcı'" size="lg" />
      <div class="min-w-0">
        <p class="truncate font-semibold">{{ auth.currentUser?.displayName }}</p>
        <p class="truncate text-xs text-gray-500">{{ auth.currentUser?.email }}</p>
      </div>
    </div>
    <nav class="flex flex-col gap-1">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :class="['flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium', isActive(l.to) ? 'bg-[#0d1b6e] text-white' : 'text-gray-700 hover:bg-blue-50']">
        <AIcon :name="l.icon" :size="18" /> {{ l.label }}
      </NuxtLink>
    </nav>
    <AButton variant="ghost" block class="mt-4 !justify-start text-red-600" @click="logout"><AIcon name="arrow-left" :size="18" /> Çıkış Yap</AButton>
  </aside>
</template>
