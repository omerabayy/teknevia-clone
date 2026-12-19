<script setup lang="ts">
useSeoMeta({ title: 'Gizlilik Politikası – Teknevia', description: 'Gizlilik Politikası metni.' })
</script>

<template>
  <div class="container-page py-10">
    <MBreadcrumb :items="[{ label: 'Gizlilik Politikası' }]" />
    <article class="prose-page rounded-xl bg-white p-8 shadow-card">
      <h1>Gizlilik Politikası</h1>
      <p class="text-sm text-gray-500">Son güncelleme: 1 Ocak 2024 — Eğitim amaçlı örnek metindir.</p>
      <h2>1. Toplanan Veriler</h2><p>Hesap oluştururken ad, e-posta ve telefon bilgilerinizi; rezervasyon sırasında tarih ve misafir bilgilerini topluyoruz.</p>
      <h2>2. Verilerin Kullanımı</h2><p>Verileriniz yalnızca rezervasyon süreçlerini yürütmek, sizinle iletişim kurmak ve hizmet kalitesini artırmak için kullanılır.</p>
      <h2>3. Çerezler</h2><p>Oturum yönetimi ve sepet bilgisi için zorunlu çerezler ile tercihe bağlı analitik çerezler kullanılır.</p>
      <h2>4. Üçüncü Taraflar</h2><p>Ödeme altyapısı ve kimlik doğrulama (Firebase) dışında verileriniz üçüncü taraflarla paylaşılmaz.</p>
      <h2>5. Haklarınız</h2><p>KVKK kapsamında verilerinize erişme, düzeltme ve silinmesini talep etme hakkına sahipsiniz.</p>
    </article>
  </div>
</template>
