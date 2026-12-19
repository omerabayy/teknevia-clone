<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; count?: number; readonly?: boolean; size?: 'sm' | 'md' | 'lg' }>(), { readonly: true, size: 'md' })
const emit = defineEmits<{ 'update:value': [value: number] }>()
const px = computed(() => ({ sm: 14, md: 18, lg: 26 })[props.size])
// Her yıldız için doluluk oranı: 1 dolu, 0.5 yarım, 0 boş
const stars = computed(() => [1, 2, 3, 4, 5].map((i) => (props.value >= i ? 1 : props.value >= i - 0.5 ? 0.5 : 0)))
const uid = useId()
</script>

<template>
  <div class="inline-flex items-center gap-1">
    <div class="flex">
      <button v-for="(fill, i) in stars" :key="i" type="button" :disabled="readonly" :class="readonly ? 'cursor-default' : 'cursor-pointer'" :aria-label="`${i + 1} yıldız`" @click="emit('update:value', i + 1)">
        <svg :width="px" :height="px" viewBox="0 0 24 24">
          <defs>
            <linearGradient :id="`g-${uid}-${i}`"><stop :offset="`${fill * 100}%`" stop-color="#f59e0b" /><stop :offset="`${fill * 100}%`" stop-color="#e5e7eb" /></linearGradient>
          </defs>
          <path :fill="`url(#g-${uid}-${i})`" d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      </button>
    </div>
    <span v-if="count !== undefined" class="text-xs text-gray-500">{{ value.toFixed(1) }} ({{ count }})</span>
  </div>
</template>
