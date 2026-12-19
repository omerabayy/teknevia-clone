<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()
const goCheckout = () => { ui.closeMiniCart(); return navigateTo('/checkout') }
</script>

<template>
  <div class="fixed inset-0 z-50">
    <div class="absolute inset-0 bg-black/40" @click="ui.closeMiniCart()" />
    <aside class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
      <div class="flex items-center justify-between border-b p-4">
        <h2 class="text-lg font-bold">Sepetim ({{ cart.itemCount }} ürün)</h2>
        <button aria-label="Kapat" @click="ui.closeMiniCart()"><AIcon name="close" /></button>
      </div>
      <div class="flex-1 overflow-y-auto px-4">
        <p v-if="!cart.items.length" class="py-16 text-center text-gray-500">Sepetiniz boş</p>
        <MCartItem v-for="i in cart.items" :key="i.boatId + (i.date ?? '')" :item="i" @remove="cart.removeItem" @update-qty="cart.updateQuantity($event.id, $event.qty)" />
      </div>
      <div class="space-y-3 border-t p-4">
        <div class="flex items-center justify-between"><span class="font-medium">Toplam</span><APrice :amount="cart.total" /></div>
        <AButton variant="secondary" block @click="ui.closeMiniCart()">Alışverişe Devam</AButton>
        <AButton block :disabled="!cart.items.length" @click="goCheckout">Ödemeye Geç</AButton>
      </div>
    </aside>
  </div>
</template>
