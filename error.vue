<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
    <p class="text-7xl font-extrabold text-[#0d1b6e]">{{ error.statusCode }}</p>
    <h1 class="mt-4 text-2xl font-bold">{{ is404 ? 'Sayfa Bulunamadı' : 'Bir hata oluştu' }}</h1>
    <p class="mt-2 max-w-md text-gray-500">{{ is404 ? 'Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.' : error.message }}</p>
    <AButton class="mt-6" size="lg" @click="goHome"><AIcon name="home" :size="18" /> Ana Sayfaya Dön</AButton>
  </div>
</template>
