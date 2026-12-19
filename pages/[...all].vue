<script setup lang="ts">
useSeoMeta({ title: 'Sayfa Bulunamadı – Teknevia', robots: 'noindex' })
if (import.meta.server) { const ev = useRequestEvent(); if (ev) setResponseStatus(ev, 404) }
</script>

<template>
  <div class="container-page flex flex-col items-center py-24 text-center">
    <p class="text-8xl font-extrabold text-[#0d1b6e]">404</p>
    <h1 class="mt-4 text-2xl font-bold">Sayfa Bulunamadı</h1>
    <p class="mt-2 text-gray-500">Aradığınız sayfa denizin derinliklerinde kaybolmuş olabilir.</p>
    <NuxtLink to="/" class="mt-6 rounded-lg bg-[#0d1b6e] px-6 py-3 font-semibold text-white hover:bg-[#1a3a8f]">Ana Sayfaya Dön</NuxtLink>
  </div>
</template>
