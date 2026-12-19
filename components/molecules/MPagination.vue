<script setup lang="ts">
const props = defineProps<{ currentPage: number; totalPages: number }>()
const emit = defineEmits<{ 'page-change': [page: number] }>()
// En fazla 5 sayfa numarası, aktif sayfa ortada
const pages = computed(() => {
  const start = Math.max(1, Math.min(props.currentPage - 2, props.totalPages - 4))
  const end = Math.min(props.totalPages, start + 4)
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})
const go = (p: number) => { if (p >= 1 && p <= props.totalPages && p !== props.currentPage) emit('page-change', p) }
</script>

<template>
  <nav v-if="totalPages > 1" class="mt-8 flex items-center justify-center gap-1" aria-label="Sayfalama">
    <AButton variant="secondary" size="sm" :disabled="currentPage <= 1" @click="go(currentPage - 1)"><AIcon name="chevron-left" :size="16" /> Önceki</AButton>
    <AButton v-for="p in pages" :key="p" size="sm" :variant="p === currentPage ? 'primary' : 'ghost'" @click="go(p)">{{ p }}</AButton>
    <AButton variant="secondary" size="sm" :disabled="currentPage >= totalPages" @click="go(currentPage + 1)">Sonraki <AIcon name="chevron-right" :size="16" /></AButton>
  </nav>
</template>
