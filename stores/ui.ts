import { defineStore } from 'pinia'
import type { Toast, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterPanelOpen = ref(false)
  const isLoginModalOpen = ref(false)
  const isAddressModalOpen = ref(false)
  const activeToasts = ref<Toast[]>([])

  const toggleMiniCart = () => { isMiniCartOpen.value = !isMiniCartOpen.value }
  const closeMiniCart = () => { isMiniCartOpen.value = false }
  const toggleMobileMenu = () => { isMobileMenuOpen.value = !isMobileMenuOpen.value }
  const showLoginModal = () => { isLoginModalOpen.value = true }
  const closeLoginModal = () => { isLoginModalOpen.value = false }

  function dismissToast(id: string) {
    activeToasts.value = activeToasts.value.filter((t) => t.id !== id)
  }
  function showToast(message: string, type: ToastType = 'info', duration = 3000) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    activeToasts.value.push({ id, message, type, duration })
    if (import.meta.client) setTimeout(() => dismissToast(id), duration)
    return id
  }

  return { isMiniCartOpen, isMobileMenuOpen, isFilterPanelOpen, isLoginModalOpen, isAddressModalOpen, activeToasts, toggleMiniCart, closeMiniCart, toggleMobileMenu, showLoginModal, closeLoginModal, showToast, dismissToast }
})
