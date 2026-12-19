<script setup lang="ts">
const props = defineProps<{ images: string[]; alt: string }>()
const active = ref(0)
const lightbox = ref(false)
const thumbs = computed(() => props.images.slice(0, 5))
</script>

<template>
  <div>
    <button class="block w-full overflow-hidden rounded-xl" aria-label="Büyüt" @click="lightbox = true">
      <img :src="images[active]" :alt="alt" class="h-[260px] w-full object-cover md:h-[440px]">
    </button>
    <div class="mt-3 grid grid-cols-5 gap-2">
      <button v-for="(img, i) in thumbs" :key="img" :class="['overflow-hidden rounded-lg ring-2', i === active ? 'ring-[#3b82f6]' : 'ring-transparent']" @click="active = i">
        <img :src="img" :alt="`${alt} ${i + 1}`" class="h-16 w-full object-cover md:h-20">
      </button>
    </div>
    <div v-if="lightbox" class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" @click.self="lightbox = false">
      <button class="absolute right-4 top-4 text-white" aria-label="Kapat" @click="lightbox = false"><AIcon name="close" :size="28" /></button>
      <button class="absolute left-4 text-white" aria-label="Önceki" @click="active = (active - 1 + thumbs.length) % thumbs.length"><AIcon name="chevron-left" :size="36" /></button>
      <img :src="images[active]" :alt="alt" class="max-h-[85vh] max-w-full rounded-lg">
      <button class="absolute right-4 text-white" aria-label="Sonraki" @click="active = (active + 1) % thumbs.length"><AIcon name="chevron-right" :size="36" /></button>
    </div>
  </div>
</template>
