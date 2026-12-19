<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <OAppHeader />
    <div class="container-page flex-1 py-8">
      <button class="mb-4 flex items-center gap-2 font-medium text-[#0d1b6e] lg:hidden" @click="open = !open"><AIcon name="menu" /> Hesap Menüsü</button>
      <div class="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div :class="[open ? 'block' : 'hidden', 'lg:block']"><OAccountSidebar /></div>
        <main><slot /></main>
      </div>
    </div>
    <OAppFooter />
    <OMobileMenu />
  </div>
</template>
