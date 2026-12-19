<script setup lang="ts">
import type { Boat } from '~/types'
const props = withDefaults(defineProps<{ boat: Boat; discount?: number; size?: 'sm' | 'md' | 'lg' }>(), { discount: 0, size: 'md' })
const unitLabel = computed(() => ({ per_hour: '/ saat', per_day: '/ gün', per_person: '/ kişi' })[props.boat.priceUnit])
const amount = computed(() => (props.discount ? Math.round(props.boat.price * (1 - props.discount / 100)) : props.boat.price))
</script>

<template>
  <APrice :amount="amount" :original-price="discount ? boat.price : undefined" :suffix="unitLabel" :size="size" />
</template>
