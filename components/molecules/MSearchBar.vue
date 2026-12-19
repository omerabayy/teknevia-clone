<script setup lang="ts">
const props = withDefaults(defineProps<{ initial?: string; large?: boolean }>(), { initial: '', large: false })
const emit = defineEmits<{ search: [query: string]; input: [query: string] }>()
const query = ref(props.initial)
const debounced = useDebounce(query, 300)
watch(debounced, (v) => emit('input', v))
const submit = () => emit('search', query.value.trim())
</script>

<template>
  <form class="flex w-full items-center gap-2" role="search" @submit.prevent="submit">
    <AInput v-model="query" type="search" placeholder="Tekne ara..." :class="large ? 'text-base' : ''" />
    <AButton type="submit" :size="large ? 'lg' : 'md'" aria-label="Ara"><AIcon name="search" :size="18" /></AButton>
  </form>
</template>
