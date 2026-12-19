<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: number; min?: number; max?: number }>(), { min: 1, max: 99 })
const emit = defineEmits<{ 'update:modelValue': [value: number] }>()
const set = (n: number) => emit('update:modelValue', Math.min(props.max, Math.max(props.min, Number.isFinite(n) ? n : props.min)))
</script>

<template>
  <div class="inline-flex items-center gap-1">
    <AButton variant="secondary" size="sm" aria-label="Azalt" :disabled="modelValue <= min" @click="set(modelValue - 1)"><AIcon name="minus" :size="14" /></AButton>
    <div class="w-14"><AInput type="number" :model-value="modelValue" :min="min" :max="max" class="text-center" @update:model-value="set(Number($event))" /></div>
    <AButton variant="secondary" size="sm" aria-label="Arttır" :disabled="modelValue >= max" @click="set(modelValue + 1)"><AIcon name="plus" :size="14" /></AButton>
  </div>
</template>
