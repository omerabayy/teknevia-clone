import type { ToastType } from '~/types'

export function useToast() {
  const ui = useUiStore()
  return {
    toasts: computed(() => ui.activeToasts),
    show: (message: string, type: ToastType = 'info') => ui.showToast(message, type),
    success: (message: string) => ui.showToast(message, 'success'),
    error: (message: string) => ui.showToast(message, 'error'),
    dismiss: (id: string) => ui.dismissToast(id),
  }
}
