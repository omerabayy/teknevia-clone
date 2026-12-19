<script setup lang="ts">
import type { Order } from '~/types'
definePageMeta({ layout: 'account', middleware: ['auth'], ssr: false })
useSeoMeta({ title: 'Siparişlerim – Teknevia', robots: 'noindex' })
const auth = useAuthStore()
const orders = ref<Order[]>(loadOrders(auth.currentUser?.uid ?? 'guest'))
const fmt = (d: string) => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <div>
    <h1 class="mb-6 text-2xl font-bold text-[#0d1b6e]">Siparişlerim</h1>
    <div v-if="!orders.length" class="rounded-xl bg-white p-10 text-center text-gray-500 shadow-card">Henüz siparişiniz yok. <NuxtLink to="/boats" class="font-semibold text-[#1a3a8f]">Tekneleri keşfedin</NuxtLink></div>
    <div class="space-y-4">
      <div v-for="o in orders" :key="o.id" class="flex flex-wrap items-center gap-4 rounded-xl bg-white p-5 shadow-card">
        <div class="flex-1">
          <p class="font-semibold">Sipariş #{{ o.id }}</p>
          <p class="text-sm text-gray-500">{{ fmt(o.createdAt) }} · {{ o.items.length }} rezervasyon</p>
        </div>
        <ABadge :variant="orderStatusVariant[o.status]" :text="orderStatusLabel[o.status]" size="md" />
        <APrice :amount="o.total" />
        <NuxtLink :to="`/account/orders/${o.id}`" class="text-sm font-semibold text-[#1a3a8f]">Detay →</NuxtLink>
      </div>
    </div>
  </div>
</template>
