<script setup lang="ts">
const ui = useUiStore()
const toastClass = { success: 'bg-green-600', error: 'bg-red-600', warning: 'bg-amber-500', info: 'bg-[#1a3a8f]' } as const
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <OAppHeader />
    <main class="flex-1"><slot /></main>
    <OAppFooter />
    <OMiniCart v-if="ui.isMiniCartOpen" />
    <OMobileMenu />
    <div class="fixed right-4 top-20 z-[60] flex w-80 flex-col gap-2">
      <div v-for="t in ui.activeToasts" :key="t.id" :class="['flex items-start gap-2 rounded-lg px-4 py-3 text-sm text-white shadow-lg', toastClass[t.type]]" role="status">
        <span class="flex-1">{{ t.message }}</span>
        <button aria-label="Kapat" @click="ui.dismissToast(t.id)"><AIcon name="x" :size="16" /></button>
      </div>
    </div>
  </div>
</template>
