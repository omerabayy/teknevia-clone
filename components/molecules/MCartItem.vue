<script setup lang="ts">
import type { CartItem } from '~/types'
const props = defineProps<{ item: CartItem }>()
const emit = defineEmits<{ remove: [id: string]; 'update-qty': [payload: { id: string; qty: number }] }>()
const qty = computed({ get: () => props.item.quantity, set: (v: number) => emit('update-qty', { id: props.item.boatId, qty: v }) })
</script>

<template>
  <div class="flex gap-3 border-b border-gray-100 py-3">
    <img :src="item.image" :alt="item.name" class="h-20 w-24 shrink-0 rounded-lg object-cover">
    <div class="min-w-0 flex-1">
      <p class="truncate font-semibold text-gray-900">{{ item.name }}</p>
      <p v-if="item.date" class="text-xs text-gray-500">Tarih: {{ item.date }}</p>
      <APrice :amount="item.price * item.quantity" size="sm" />
      <div class="mt-1 flex items-center justify-between">
        <MQuantitySelector v-model="qty" />
        <AButton variant="ghost" size="sm" aria-label="Sil" @click="emit('remove', item.boatId)"><AIcon name="trash" :size="16" /></AButton>
      </div>
    </div>
  </div>
</template>
