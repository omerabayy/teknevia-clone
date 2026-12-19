<script setup lang="ts">
const route = useRoute()
const step = computed(() => Number(route.query.step ?? 1))
const steps = ['Adres', 'Ödeme', 'Onay']
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow">
      <div class="container-page flex flex-col items-center gap-4 py-4 md:flex-row md:justify-between">
        <NuxtLink to="/" class="text-2xl font-extrabold text-[#0d1b6e]">teknevia</NuxtLink>
        <ol class="flex items-center gap-2 text-sm">
          <li v-for="(s, i) in steps" :key="s" class="flex items-center gap-2">
            <span :class="['flex h-7 w-7 items-center justify-center rounded-full font-bold', i + 1 <= step ? 'bg-[#0d1b6e] text-white' : 'bg-gray-200 text-gray-500']">{{ i + 1 }}</span>
            <span :class="i + 1 <= step ? 'font-semibold text-[#0d1b6e]' : 'text-gray-500'">{{ s }}</span>
            <span v-if="i < steps.length - 1" class="mx-1 h-px w-8 bg-gray-300" />
          </li>
        </ol>
      </div>
    </header>
    <main class="container-page py-8"><slot /></main>
  </div>
</template>
