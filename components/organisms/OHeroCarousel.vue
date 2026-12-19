<script setup lang="ts">
import type { Banner } from '~/types'
const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const next = () => { if (props.banners.length) index.value = (index.value + 1) % props.banners.length }
const prev = () => { if (props.banners.length) index.value = (index.value - 1 + props.banners.length) % props.banners.length }
onMounted(() => { timer = setInterval(next, 3000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="relative h-[380px] overflow-hidden bg-[#0d1b6e] md:h-[460px]">
    <div v-for="(b, i) in banners" :key="b.id" :class="['absolute inset-0 transition-opacity duration-700', i === index ? 'opacity-100' : 'pointer-events-none opacity-0']">
      <img :src="b.image" :alt="b.title" class="h-full w-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-r from-[#0d1b6e]/85 to-transparent" />
      <div class="container-page absolute inset-0 flex flex-col justify-center text-white">
        <h2 class="max-w-xl text-3xl font-extrabold md:text-5xl">{{ b.title }}</h2>
        <p class="mt-3 max-w-lg text-lg text-blue-100">{{ b.subtitle }}</p>
        <NuxtLink :to="b.ctaLink" class="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#0d1b6e] hover:bg-blue-50">{{ b.ctaText }} <AIcon name="arrow-right" :size="18" /></NuxtLink>
      </div>
    </div>
    <div v-if="!banners.length" class="container-page flex h-full flex-col justify-center text-white">
      <h1 class="text-4xl font-extrabold">Hayalindeki tekneyi bul</h1>
      <p class="mt-2 text-blue-100">Türkiye'nin en güzel koylarında tekne kirala.</p>
    </div>
    <template v-if="banners.length > 1">
      <button class="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-[#0d1b6e]" aria-label="Önceki" @click="prev"><AIcon name="chevron-left" /></button>
      <button class="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-[#0d1b6e]" aria-label="Sonraki" @click="next"><AIcon name="chevron-right" /></button>
      <div class="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button v-for="(b, i) in banners" :key="b.id" :aria-label="`Slayt ${i + 1}`" :class="['h-2 rounded-full transition-all', i === index ? 'w-8 bg-white' : 'w-2 bg-white/50']" @click="index = i" />
      </div>
    </template>
  </section>
</template>
