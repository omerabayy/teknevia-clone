<script setup lang="ts">
import type { Address, Order } from '~/types'
definePageMeta({ layout: 'checkout', middleware: ['cart-not-empty'], ssr: false })
useSeoMeta({ title: 'Ödeme – Teknevia', robots: 'noindex' })
const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const uid = computed(() => auth.currentUser?.uid ?? 'guest')
const step = computed(() => Number(route.query.step ?? 1))
const goStep = (n: number) => router.push({ query: { step: String(n) } })

const savedAddresses = ref<Address[]>(loadAddresses(uid.value))
const selectedId = ref(savedAddresses.value.find((a) => a.isDefault)?.id ?? '')
const addr = reactive({ title: '', fullName: auth.currentUser?.displayName ?? '', phone: '', city: '', district: '', fullAddress: '' })
const addrV = useFormValidation<typeof addr>({
  title: { required: true, label: 'Adres başlığı' }, fullName: { required: true, label: 'Ad soyad' }, phone: { required: true, phone: true, label: 'Telefon' },
  city: { required: true, label: 'İl' }, district: { required: true, label: 'İlçe' }, fullAddress: { required: true, minLength: 10, label: 'Açık adres' },
})
const pay = reactive({ cardName: '', cardNumber: '', expiry: '', cvv: '' })
const payV = useFormValidation<typeof pay>({ cardName: { required: true, label: 'Kart üzerindeki isim' }, cardNumber: { required: true, minLength: 16, label: 'Kart numarası' }, expiry: { required: true, minLength: 5, label: 'Son kullanma' }, cvv: { required: true, minLength: 3, label: 'CVV' } })
const payError = ref('')

const chosenAddress = computed<Address>(() => savedAddresses.value.find((a) => a.id === selectedId.value) ?? { id: 'new', userId: uid.value, isDefault: false, ...addr })

function nextFromAddress() {
  if (selectedId.value) return goStep(2)
  if (!addrV.validate(addr)) return
  const created: Address = { ...addr, id: `adr-${Date.now()}`, userId: uid.value, isDefault: savedAddresses.value.length === 0 }
  savedAddresses.value = [...savedAddresses.value, created]
  saveAddresses(uid.value, savedAddresses.value)
  selectedId.value = created.id
  goStep(2)
}
function nextFromPayment() {
  const digits = pay.cardNumber.replace(/\s/g, '')
  if (!payV.validate({ ...pay, cardNumber: digits })) return
  if (!/^\d{16}$/.test(digits)) { payError.value = 'Kart numarası 16 haneli olmalıdır.'; return }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(pay.expiry)) { payError.value = 'Son kullanma tarihi AA/YY formatında olmalıdır.'; return }
  payError.value = ''
  goStep(3)
}
const placing = ref(false)
async function placeOrder() {
  placing.value = true
  await new Promise((r) => setTimeout(r, 800)) // ödeme simülasyonu
  const order: Order = { id: `TV${Date.now().toString().slice(-8)}`, userId: uid.value, items: [...cart.items], total: Math.round(cart.total * 1.2), status: 'confirmed', createdAt: new Date().toISOString(), address: chosenAddress.value, paymentMethod: `Kredi Kartı •••• ${pay.cardNumber.replace(/\s/g, '').slice(-4)}` }
  saveOrders(uid.value, [order, ...loadOrders(uid.value)])
  cart.clearCart()
  placing.value = false
  await navigateTo({ path: '/checkout/success', query: { order: order.id } })
}
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-[1fr_360px]">
    <div class="rounded-xl bg-white p-6 shadow-card">
      <template v-if="step === 1">
        <h2 class="mb-4 text-xl font-bold">1. Teslimat / İletişim Adresi</h2>
        <div v-if="savedAddresses.length" class="mb-6 space-y-2">
          <label v-for="a in savedAddresses" :key="a.id" :class="['flex cursor-pointer gap-3 rounded-lg border p-3', selectedId === a.id ? 'border-[#3b82f6] bg-blue-50' : 'border-gray-200']">
            <input v-model="selectedId" type="radio" :value="a.id" class="accent-[#0d1b6e]">
            <span><strong>{{ a.title }}</strong> – {{ a.fullName }}<br><span class="text-sm text-gray-500">{{ a.fullAddress }}, {{ a.district }}/{{ a.city }}</span></span>
          </label>
          <label class="flex cursor-pointer gap-3 rounded-lg border border-dashed p-3"><input v-model="selectedId" type="radio" value="" class="accent-[#0d1b6e]"> Yeni adres ekle</label>
        </div>
        <div v-if="!selectedId" class="grid gap-4 md:grid-cols-2">
          <AInput v-model="addr.title" label="Adres başlığı" placeholder="Ev, İş..." required :error="addrV.errors.value.title" />
          <AInput v-model="addr.fullName" label="Ad Soyad" required :error="addrV.errors.value.fullName" />
          <AInput v-model="addr.phone" label="Telefon" placeholder="05xx xxx xx xx" required :error="addrV.errors.value.phone" />
          <AInput v-model="addr.city" label="İl" required :error="addrV.errors.value.city" />
          <AInput v-model="addr.district" label="İlçe" required :error="addrV.errors.value.district" />
          <div class="md:col-span-2"><ATextarea v-model="addr.fullAddress" label="Açık adres" :rows="3" required :error="addrV.errors.value.fullAddress" /></div>
        </div>
        <AButton class="mt-6" size="lg" @click="nextFromAddress">Ödemeye Devam <AIcon name="arrow-right" :size="16" /></AButton>
      </template>
      <template v-else-if="step === 2">
        <h2 class="mb-4 text-xl font-bold">2. Ödeme Bilgileri</h2>
        <p class="mb-4 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">Bu bir simülasyondur, gerçek ödeme alınmaz. Örnek: 4242 4242 4242 4242</p>
        <div class="grid gap-4 md:grid-cols-2">
          <div class="md:col-span-2"><AInput v-model="pay.cardName" label="Kart üzerindeki isim" required :error="payV.errors.value.cardName" /></div>
          <div class="md:col-span-2"><AInput v-model="pay.cardNumber" label="Kart numarası" placeholder="0000 0000 0000 0000" required :error="payV.errors.value.cardNumber" /></div>
          <AInput v-model="pay.expiry" label="Son kullanma (AA/YY)" placeholder="12/28" required :error="payV.errors.value.expiry" />
          <AInput v-model="pay.cvv" type="password" label="CVV" placeholder="•••" required :error="payV.errors.value.cvv" />
        </div>
        <AErrorMessage :message="payError" />
        <div class="mt-6 flex gap-3">
          <AButton variant="secondary" @click="goStep(1)"><AIcon name="arrow-left" :size="16" /> Geri</AButton>
          <AButton size="lg" @click="nextFromPayment">Özete Git <AIcon name="arrow-right" :size="16" /></AButton>
        </div>
      </template>
      <template v-else>
        <h2 class="mb-4 text-xl font-bold">3. Özet ve Onay</h2>
        <div class="space-y-3 text-sm">
          <div class="rounded-lg bg-gray-50 p-4"><p class="font-semibold">Adres</p><p>{{ chosenAddress.fullName }} – {{ chosenAddress.phone }}</p><p class="text-gray-500">{{ chosenAddress.fullAddress }}, {{ chosenAddress.district }}/{{ chosenAddress.city }}</p></div>
          <div class="rounded-lg bg-gray-50 p-4"><p class="font-semibold">Ödeme</p><p>Kredi Kartı •••• {{ pay.cardNumber.replace(/\s/g, '').slice(-4) || '----' }}</p></div>
          <div class="rounded-lg bg-gray-50 p-4"><p class="mb-1 font-semibold">Rezervasyonlar</p><p v-for="i in cart.items" :key="i.boatId">{{ i.name }} <span v-if="i.date" class="text-gray-500">({{ i.date }})</span> × {{ i.quantity }}</p></div>
        </div>
        <div class="mt-6 flex gap-3">
          <AButton variant="secondary" @click="goStep(2)"><AIcon name="arrow-left" :size="16" /> Geri</AButton>
          <AButton size="lg" :loading="placing" @click="placeOrder">Siparişi Onayla</AButton>
        </div>
      </template>
    </div>
    <OCheckoutSummary :items="cart.items" />
  </div>
</template>
