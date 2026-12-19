<script setup lang="ts">
import type { CartItem } from '~/types'
const props = defineProps<{ items: CartItem[] }>()
const coupon = ref('')
const couponMsg = ref('')
const discountRate = ref(0)
const subtotal = computed(() => props.items.reduce((s, i) => s + i.price * i.quantity, 0))
const discount = computed(() => Math.round(subtotal.value * discountRate.value))
const tax = computed(() => Math.round((subtotal.value - discount.value) * 0.2))
const total = computed(() => subtotal.value - discount.value + tax.value)
// Simüle kupon: TEKNE10 => %10 indirim
function applyCoupon() {
  if (coupon.value.trim().toUpperCase() === 'TEKNE10') { discountRate.value = 0.1; couponMsg.value = 'Kupon uygulandı: %10 indirim' }
  else { discountRate.value = 0; couponMsg.value = 'Geçersiz kupon kodu' }
}
</script>

<template>
  <aside class="space-y-3 rounded-xl bg-white p-5 shadow-card">
    <h3 class="text-lg font-bold">Sipariş Özeti</h3>
    <ul class="space-y-1 text-sm text-gray-600">
      <li v-for="i in items" :key="i.boatId" class="flex justify-between gap-2"><span class="truncate">{{ i.name }} × {{ i.quantity }}</span><span>{{ (i.price * i.quantity).toLocaleString('tr-TR') }} ₺</span></li>
    </ul>
    <ADivider />
    <div class="flex justify-between text-sm"><span>Ara toplam</span><APrice :amount="subtotal" size="sm" /></div>
    <div v-if="discount" class="flex justify-between text-sm text-green-700"><span>İndirim</span><span>-{{ discount.toLocaleString('tr-TR') }} ₺</span></div>
    <div class="flex justify-between text-sm"><span>Kargo / Hizmet</span><span class="font-semibold text-green-600">Ücretsiz</span></div>
    <div class="flex justify-between text-sm"><span>KDV (%20)</span><APrice :amount="tax" size="sm" /></div>
    <ADivider />
    <div class="flex items-center justify-between"><span class="font-bold">Toplam</span><APrice :amount="total" size="lg" /></div>
    <div class="flex gap-2 pt-2"><AInput v-model="coupon" placeholder="Kupon kodu (TEKNE10)" /><AButton variant="outline" @click="applyCoupon">Uygula</AButton></div>
    <p v-if="couponMsg" :class="['text-xs', discountRate ? 'text-green-600' : 'text-red-600']">{{ couponMsg }}</p>
    <slot />
  </aside>
</template>
