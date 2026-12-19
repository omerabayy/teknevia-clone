import { defineStore } from 'pinia'
import type { Firestore } from 'firebase/firestore'
import type { CartItem } from '~/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const total = computed(() => items.value.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const itemCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))

  function persist() {
    if (!import.meta.client) return
    localStorage.setItem('tv_cart', JSON.stringify(items.value))
    void syncWithFirestore()
  }

  function restore() {
    if (!import.meta.client) return
    try { items.value = JSON.parse(localStorage.getItem('tv_cart') ?? '[]') as CartItem[] } catch { items.value = [] }
  }

  function addItem(item: CartItem) {
    const existing = items.value.find((i) => i.boatId === item.boatId && i.date === item.date)
    if (existing) existing.quantity += item.quantity
    else items.value.push({ ...item })
    persist()
  }

  function removeItem(boatId: string) {
    items.value = items.value.filter((i) => i.boatId !== boatId)
    persist()
  }

  function updateQuantity(boatId: string, quantity: number) {
    const item = items.value.find((i) => i.boatId === boatId)
    if (!item) return
    if (quantity <= 0) return removeItem(boatId)
    item.quantity = quantity
    persist()
  }

  function clearCart() {
    items.value = []
    persist()
  }

  // Giriş yapmış kullanıcının sepetini Firestore'a yazar (Firebase yoksa sessizce atlar)
  async function syncWithFirestore() {
    if (!import.meta.client) return
    const db = useNuxtApp().$firestore as Firestore | null | undefined
    const user = useAuthStore().currentUser
    if (!db || !user) return
    try {
      const { doc, setDoc } = await import('firebase/firestore')
      await setDoc(doc(db, 'carts', user.uid), { items: items.value, updatedAt: new Date().toISOString() })
    } catch (e) {
      console.warn('[cart] Firestore senkronizasyonu başarısız', e)
    }
  }

  return { items, total, itemCount, addItem, removeItem, updateQuantity, clearCart, syncWithFirestore, restore }
})
