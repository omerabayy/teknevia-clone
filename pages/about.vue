<script setup lang="ts">
useSeoMeta({ title: 'Hakkımızda – Teknevia', description: 'Teknevia klonunun hikayesi, misyonu ve ekibi.' })
const team = [
  { name: 'Deniz Yılmaz', role: 'Kurucu & CEO' },
  { name: 'Ege Kaya', role: 'Teknoloji Direktörü' },
  { name: 'Mavi Demir', role: 'Operasyon Müdürü' },
  { name: 'Ada Şahin', role: 'Müşteri Deneyimi Lideri' },
]
</script>

<template>
  <div class="container-page py-10">
    <MBreadcrumb :items="[{ label: 'Hakkımızda' }]" />
    <div class="prose-page">
      <h1>Hakkımızda</h1>
      <p>2019 yılında Bodrum'da bir grup denizsever tarafından kurulan platformumuz, tekne sahipleriyle denizi seven misafirleri tek bir çatı altında buluşturmak amacıyla yola çıktı. Bugün Türkiye'nin 20'den fazla bölgesinde yüzlerce tekne ve tur seçeneği sunuyoruz.</p>
      <p>Kuruluş hikayemiz basit bir soruyla başladı: "Tekne kiralamak neden bu kadar zor?" Telefonla fiyat sormak, belirsiz müsaitlik ve güvensiz ödeme süreçlerini dijitalleştirerek herkesin birkaç tıkla rezervasyon yapabilmesini sağladık.</p>
      <p class="text-sm text-gray-500">Not: Bu sayfa eğitim amaçlı bir klon projesidir; içerik tamamen kurgusaldır.</p>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-2">
      <div class="rounded-xl bg-white p-6 shadow-card"><h2 class="mb-2 text-xl font-bold text-[#0d1b6e]">Misyonumuz</h2><p class="text-gray-700">Denizle buluşmayı herkes için güvenli, şeffaf ve erişilebilir kılmak.</p></div>
      <div class="rounded-xl bg-white p-6 shadow-card"><h2 class="mb-2 text-xl font-bold text-[#0d1b6e]">Vizyonumuz</h2><p class="text-gray-700">Akdeniz'in en güvenilir deniz turizmi platformu olmak.</p></div>
    </div>
    <h2 class="section-title mt-12">Ekibimiz</h2>
    <div class="grid grid-cols-2 gap-6 md:grid-cols-4">
      <div v-for="m in team" :key="m.name" class="rounded-xl bg-white p-6 text-center shadow-card">
        <AAvatar :alt="m.name" size="xl" class="mx-auto" />
        <p class="mt-3 font-semibold">{{ m.name }}</p><p class="text-sm text-gray-500">{{ m.role }}</p>
      </div>
    </div>
  </div>
</template>
