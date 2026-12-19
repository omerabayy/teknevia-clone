<script setup lang="ts">
definePageMeta({ ssr: false })
useSeoMeta({ title: 'Sepetim – Teknevia', robots: 'noindex' })
const cart = useCartStore()
</script>

<template>
  <div class="container-page py-8">
    <MBreadcrumb :items="[{ label: 'Sepetim' }]" />
    <h1 class="mb-6 text-3xl font-bold text-[#0d1b6e]">Sepetim</h1>
    <div v-if="!cart.items.length" class="flex flex-col items-center rounded-xl bg-white py-16 text-center shadow-card">
      <AIcon name="cart" :size="64" class="text-blue-200" />
      <p class="mt-4 text-lg font-semibold">Sepetiniz boş</p>
      <p class="text-sm text-gray-500">Hayalinizdeki tekneyi bulup sepete ekleyin.</p>
      <NuxtLink to="/boats" class="mt-6 rounded-lg bg-[#0d1b6e] px-6 py-3 font-semibold text-white">Tekneleri Keşfet</NuxtLink>
    </div>
    <div v-else class="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div class="rounded-xl bg-white px-5 shadow-card">
        <MCartItem v-for="i in cart.items" :key="i.boatId + (i.date ?? '')" :item="i" @remove="cart.removeItem" @update-qty="cart.updateQuantity($event.id, $event.qty)" />
        <div class="flex justify-end py-3"><AButton variant="ghost" size="sm" @click="cart.clearCart()"><AIcon name="trash" :size="16" /> Sepeti Temizle</AButton></div>
      </div>
      <OCheckoutSummary :items="cart.items">
        <div class="space-y-2 pt-2">
          <AButton block size="lg" @click="navigateTo('/checkout')">Ödemeye Geç</AButton>
          <AButton block variant="secondary" @click="navigateTo('/boats')">Alışverişe Devam</AButton>
        </div>
      </OCheckoutSummary>
    </div>
  </div>
</template>
