<script setup lang="ts">
useSeoMeta({ title: 'Kullanım Koşulları – Teknevia', description: 'Kullanım Koşulları metni.' })
</script>

<template>
  <div class="container-page py-10">
    <MBreadcrumb :items="[{ label: 'Kullanım Koşulları' }]" />
    <article class="prose-page rounded-xl bg-white p-8 shadow-card">
      <h1>Kullanım Koşulları</h1>
      <p class="text-sm text-gray-500">Son güncelleme: 1 Ocak 2024 — Eğitim amaçlı örnek metindir.</p>
      <h2>1. Taraflar</h2><p>Bu koşullar platform ile kullanıcı arasındaki ilişkiyi düzenler.</p>
      <h2>2. Hesap Sorumluluğu</h2><p>Hesap bilgilerinizin gizliliğinden siz sorumlusunuz.</p>
      <h2>3. Rezervasyon</h2><p>Rezervasyon, ödeme onaylandığında kesinleşir. Tekne sahibinin kurallarına uyulması zorunludur.</p>
      <h2>4. Güvenlik</h2><p>Kaptan ve mürettebatın güvenlik talimatlarına uyulmalıdır; aksi halde tur sonlandırılabilir.</p>
      <h2>5. Değişiklikler</h2><p>Platform bu koşulları önceden bildirmek kaydıyla güncelleyebilir.</p>
    </article>
  </div>
</template>
