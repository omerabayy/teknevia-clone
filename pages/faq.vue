<script setup lang="ts">
useSeoMeta({ title: 'Sıkça Sorulan Sorular – Teknevia', description: 'Tekne kiralama hakkında merak edilenler.' })
const faqs = [
  ['Tekne kiralamak için ehliyet gerekir mi?', 'Kaptanlı kiralamalarda ehliyet gerekmez. Kaptansız (bareboat) kiralamada ICC veya amatör denizci belgesi gerekir.'],
  ['Rezervasyonu nasıl iptal edebilirim?', 'Hesabım > Siparişlerim sayfasından iptal talebi oluşturabilirsiniz. 72 saat öncesine kadar iptaller ücretsizdir.'],
  ['Fiyata neler dahildir?', 'Kaptan, mürettebat ve standart yakıt çoğu teknede fiyata dahildir. Detaylar tekne sayfasındaki özellikler bölümünde yer alır.'],
  ['Kötü havada ne olur?', 'Liman başkanlığının sefer izni vermediği durumlarda tarih değişikliği veya tam iade yapılır.'],
  ['Yemek ve içecek getirebilir miyim?', 'Çoğu teknede kendi yiyecek-içeceğinizi getirebilirsiniz. Bazı tekneler ek ücretli catering de sunar.'],
  ['Ödeme güvenli mi?', 'Tüm ödemeler 256-bit SSL ile şifrelenir ve kart bilgileriniz saklanmaz.'],
  ['Kaç kişi ile tekne kiralayabilirim?', 'Her teknenin maksimum kapasitesi ilan sayfasında belirtilir; bu sayı yasal sınırdır.'],
  ['Evcil hayvan kabul ediliyor mu?', 'Tekne sahibinin onayına bağlıdır. Rezervasyon öncesi destek ekibimize danışabilirsiniz.'],
  ['Konaklamalı kiralama mümkün mü?', 'Evet, gulet ve yatlarda mavi yolculuk dahil çok günlü konaklamalı seçenekler mevcuttur.'],
  ['Kampanya kodlarını nasıl kullanırım?', 'Sepet veya ödeme adımında kupon kodu alanına kodu girip "Uygula" butonuna basmanız yeterlidir.'],
  ['Çocuklar için can yeleği var mı?', 'Tüm teknelerde yetişkin ve çocuk can yelekleri zorunlu olarak bulunur.'],
]
const open = ref<number | null>(0)
</script>

<template>
  <div class="container-page max-w-3xl py-10">
    <MBreadcrumb :items="[{ label: 'SSS' }]" />
    <h1 class="mb-6 text-3xl font-bold text-[#0d1b6e]">Sıkça Sorulan Sorular</h1>
    <div class="divide-y rounded-xl bg-white shadow-card">
      <div v-for="([q, a], i) in faqs" :key="q">
        <button class="flex w-full items-center justify-between px-5 py-4 text-left font-medium" :aria-expanded="open === i" @click="open = open === i ? null : i">
          {{ q }}<AIcon name="chevron-down" :size="18" :class="['transition', open === i ? 'rotate-180' : '']" />
        </button>
        <p v-if="open === i" class="px-5 pb-4 text-gray-600">{{ a }}</p>
      </div>
    </div>
  </div>
</template>
