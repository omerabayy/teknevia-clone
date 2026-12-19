import type { Ref } from 'vue'

export function useDebounce<T>(value: Ref<T>, delay = 300): Ref<T> {
  const debounced = ref(value.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined
  watchEffect((onCleanup) => {
    const current = value.value
    timer = setTimeout(() => { debounced.value = current }, delay)
    onCleanup(() => clearTimeout(timer))
  })
  return debounced
}
