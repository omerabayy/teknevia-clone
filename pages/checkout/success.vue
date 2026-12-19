<script setup lang="ts">
definePageMeta({ ssr: false })
useSeoMeta({ title: 'Sipariş Onaylandı – Teknevia', robots: 'noindex' })
const route = useRoute()
const orderId = computed(() => (typeof route.query.order === 'string' ? route.query.order : '—'))
</script>

<template>
  <div class="container-page flex flex-col items-center py-20 text-center">
    <span class="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600"><AIcon name="check" :size="40" /></span>
    <h1 class="mt-6 text-3xl font-bold text-[#0d1b6e]">Siparişiniz alındı!</h1>
    <p class="mt-2 text-gray-600">Sipariş numaranız: <strong>{{ orderId }}</strong></p>
    <p class="text-sm text-gray-500">Rezervasyon detayları e-posta adresinize gönderildi (simülasyon).</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <AButton size="lg" @click="navigateTo('/account/orders')">Siparişlerime Git</AButton>
      <AButton size="lg" variant="outline" @click="navigateTo('/boats')">Alışverişe Devam</AButton>
    </div>
  </div>
</template>
