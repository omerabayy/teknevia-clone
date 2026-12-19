<script setup lang="ts">
const route = useRoute()
const cart = useCartStore()
const ui = useUiStore()
const slug = computed(() => String(route.params.slug))
const { data: detail } = await useBoatDetail(() => slug.value)
if (!detail.value) throw createError({ statusCode: 404, statusMessage: 'Tekne bulunamadı', fatal: true })

const boat = computed(() => detail.value!.data)
const discount = computed(() => detail.value?.campaign?.discount ?? 0)
const unitPrice = computed(() => Math.round(boat.value.price * (1 - discount.value / 100)))
const { data: reviews } = await useBoatReviews(() => boat.value.id)
const { data: similar } = await useSimilarBoats(() => boat.value.id)

const date = ref('')
const guests = ref(2)
const dateError = ref('')
const total = computed(() => (boat.value.priceUnit === 'per_person' ? unitPrice.value * guests.value : unitPrice.value))

function addToCart() {
  if (!date.value) { dateError.value = 'Lütfen bir tarih seçin.'; return }
  dateError.value = ''
  cart.addItem({ boatId: boat.value.id, name: boat.value.name, price: total.value, quantity: 1, image: boat.value.images[0] ?? '', date: date.value, priceUnit: boat.value.priceUnit, location: boat.value.location })
  ui.showToast('Tekne sepete eklendi', 'success')
  ui.isMiniCartOpen = true
}

useSeoMeta({
  title: () => `${boat.value.name} – ${boat.value.location} | Teknevia`,
  description: () => boat.value.description.slice(0, 155),
  ogImage: () => boat.value.images[0],
})
</script>

<template>
  <div class="container-page py-8">
    <MBreadcrumb :items="[{ label: 'Tekne Kirala', to: '/boats' }, { label: boat.name }]" />
    <div class="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        <OBoatGallery :images="boat.images" :alt="boat.name" />
        <h1 class="mt-6 text-3xl font-bold text-[#0d1b6e]">{{ boat.name }}</h1>
        <div class="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span class="flex items-center gap-1"><AIcon name="map-pin" :size="16" /> {{ boat.location }}</span>
          <ARating :value="boat.rating" :count="boat.reviewCount" />
          <span class="flex items-center gap-1"><AIcon name="users" :size="16" /> {{ boat.capacity }} kişi</span>
          <ABadge v-if="boat.isInstantBookable" variant="green" text="Anında Rezervasyon" />
        </div>
        <p class="mt-4 leading-relaxed text-gray-700">{{ boat.description }}</p>
        <h2 class="mt-8 text-xl font-bold">Özellikler</h2>
        <ul class="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3">
          <li v-for="f in boat.features" :key="f" class="flex items-center gap-2 text-sm"><AIcon name="check" :size="16" class="text-green-600" /> {{ f }}</li>
          <li v-if="boat.length" class="flex items-center gap-2 text-sm"><AIcon name="info" :size="16" /> Uzunluk: {{ boat.length }} m</li>
          <li v-if="boat.cabins" class="flex items-center gap-2 text-sm"><AIcon name="info" :size="16" /> Kabin: {{ boat.cabins }}</li>
          <li v-if="boat.year" class="flex items-center gap-2 text-sm"><AIcon name="info" :size="16" /> Yapım yılı: {{ boat.year }}</li>
        </ul>
        <h2 class="mb-3 mt-10 text-xl font-bold">Yorumlar</h2>
        <OReviewList :reviews="reviews" />
      </div>
      <aside class="h-fit space-y-4 rounded-xl bg-white p-5 shadow-card lg:sticky lg:top-28">
        <MBoatPrice :boat="boat" :discount="discount" size="lg" />
        <MDatePicker v-model="date" label="Tarih seçin" :error="dateError" />
        <div><ALabel text="Misafir sayısı" /><MQuantitySelector v-model="guests" :min="1" :max="boat.capacity" /></div>
        <div class="flex justify-between border-t pt-3 font-semibold"><span>Toplam</span><APrice :amount="total" /></div>
        <AButton block size="lg" @click="addToCart"><AIcon name="cart" :size="18" /> Sepete Ekle</AButton>
        <p class="text-center text-xs text-gray-500">Ücretsiz iptal: rezervasyondan 72 saat öncesine kadar</p>
      </aside>
    </div>
    <section v-if="similar.length" class="mt-12">
      <h2 class="section-title">Benzer Tekneler</h2>
      <OBoatGrid :boats="similar.slice(0, 4)" compact />
    </section>
  </div>
</template>
