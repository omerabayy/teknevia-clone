<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Sipariş Detayı – Teknevia', robots: 'noindex' })
const route = useRoute()
const auth = useAuthStore()
const order = computed(() => loadOrders(auth.currentUser?.uid ?? 'guest').find((o) => o.id === route.params.id) ?? null)
</script>

<template>
  <div class="rounded-xl bg-white p-6 shadow-card">
    <NuxtLink to="/account/orders" class="text-sm text-[#1a3a8f]">← Siparişlerim</NuxtLink>
    <p v-if="!order" class="mt-6 text-gray-500">Sipariş bulunamadı.</p>
    <template v-else>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <h1 class="text-2xl font-bold text-[#0d1b6e]">Sipariş #{{ order.id }}</h1>
        <ABadge :variant="orderStatusVariant[order.status]" :text="orderStatusLabel[order.status]" size="md" />
      </div>
      <p class="text-sm text-gray-500">{{ new Date(order.createdAt).toLocaleString('tr-TR') }}</p>
      <div class="mt-6 divide-y">
        <div v-for="i in order.items" :key="i.boatId" class="flex items-center gap-4 py-3">
          <img :src="i.image" :alt="i.name" class="h-16 w-20 rounded-lg object-cover">
          <div class="flex-1"><p class="font-semibold">{{ i.name }}</p><p class="text-xs text-gray-500">{{ i.date }} · Adet: {{ i.quantity }}</p></div>
          <APrice :amount="i.price * i.quantity" size="sm" />
        </div>
      </div>
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        <div class="rounded-lg bg-gray-50 p-4 text-sm"><p class="mb-1 font-semibold">Adres</p><p>{{ order.address.fullName }} – {{ order.address.phone }}</p><p class="text-gray-500">{{ order.address.fullAddress }}, {{ order.address.district }}/{{ order.address.city }}</p></div>
        <div class="rounded-lg bg-gray-50 p-4 text-sm"><p class="mb-1 font-semibold">Ödeme</p><p>{{ order.paymentMethod }}</p><div class="mt-2 flex justify-between font-semibold"><span>Toplam (KDV dahil)</span><APrice :amount="order.total" size="sm" /></div></div>
      </div>
    </template>
  </div>
</template>
