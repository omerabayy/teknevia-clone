<script setup lang="ts">
const props = withDefaults(defineProps<{ src?: string; alt?: string; size?: 'sm' | 'md' | 'lg' | 'xl'; initials?: string }>(), { alt: '', size: 'md' })
const sizeClass = computed(() => ({ sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-16 w-16 text-lg', xl: 'h-24 w-24 text-2xl' })[props.size])
const letters = computed(() => (props.initials ?? props.alt).split(' ').map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase())
</script>

<template>
  <img v-if="src" :src="src" :alt="alt" :class="['rounded-full object-cover', sizeClass]">
  <span v-else :class="['inline-flex items-center justify-center rounded-full bg-[#0d1b6e] font-semibold text-white', sizeClass]">{{ letters || '?' }}</span>
</template>
