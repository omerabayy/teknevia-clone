<script setup lang="ts">
const cols = [
  { title: 'Hızlı Linkler', links: [['Ana Sayfa', '/'], ['Tekne Kirala', '/boats'], ['Turlar', '/tours'], ['Kampanyalar', '/search']] },
  { title: 'Bilgi', links: [['Hakkımızda', '/about'], ['İletişim', '/contact'], ['SSS', '/faq'], ['Gizlilik', '/privacy'], ['Kullanım Koşulları', '/terms'], ['İade Koşulları', '/returns']] },
  { title: 'Kategoriler', links: [['Motoryat', '/boats?category=cat-1'], ['Gulet', '/boats?category=cat-2'], ['Yelkenli', '/boats?category=cat-3'], ['Sürat Teknesi', '/boats?category=cat-4']] },
]
</script>

<template>
  <footer class="mt-16 bg-[#0d1b6e] text-blue-100">
    <div class="container-page grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-5">
      <div class="lg:col-span-1">
        <p class="text-2xl font-extrabold text-white">teknevia</p>
        <p class="mt-3 text-sm">Türkiye'nin dört bir yanında tekne, yat ve gulet kiralamanın kolay yolu. (Ders projesi klonu)</p>
      </div>
      <div v-for="c in cols" :key="c.title">
        <p class="mb-3 font-semibold text-white">{{ c.title }}</p>
        <ul class="space-y-2 text-sm">
          <li v-for="[label, to] in c.links" :key="label"><NuxtLink :to="to" class="hover:text-white">{{ label }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <p class="mb-3 font-semibold text-white">İletişim</p>
        <ul class="space-y-2 text-sm">
          <li class="flex items-center gap-2"><AIcon name="phone" :size="16" /> 0850 000 00 00</li>
          <li class="flex items-center gap-2"><AIcon name="mail" :size="16" /> destek@teknevia-klon.dev</li>
          <li class="flex items-center gap-2"><AIcon name="map-pin" :size="16" /> Beşiktaş, İstanbul</li>
        </ul>
        <div class="mt-4 flex gap-2">
          <span class="rounded-lg border border-blue-300/40 px-3 py-2 text-xs">App Store</span>
          <span class="rounded-lg border border-blue-300/40 px-3 py-2 text-xs">Google Play</span>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10 py-4 text-center text-xs">© 2024 Teknevia Klonu — Eğitim amaçlı proje.</div>
  </footer>
</template>
