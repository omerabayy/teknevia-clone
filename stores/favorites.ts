import { defineStore } from 'pinia'
import type { Firestore } from 'firebase/firestore'

export const useFavoritesStore = defineStore('favorites', () => {
  const boatIds = ref<string[]>([])
  const userId = ref<string | null>(null)

  const isFavorite = (id: string) => boatIds.value.includes(id)

  async function save() {
    if (!import.meta.client || !userId.value) return
    localStorage.setItem(`tv_fav_${userId.value}`, JSON.stringify(boatIds.value))
    const db = useNuxtApp().$firestore as Firestore | null | undefined
    if (!db) return
    try {
      const { doc, setDoc } = await import('firebase/firestore')
      await setDoc(doc(db, 'favorites', userId.value), { boatIds: boatIds.value })
    } catch (e) { console.warn('[favorites] Firestore yazılamadı', e) }
  }

  async function toggleFavorite(id: string) {
    boatIds.value = isFavorite(id) ? boatIds.value.filter((b) => b !== id) : [...boatIds.value, id]
    await save()
  }

  async function loadFavorites(uid: string) {
    userId.value = uid
    if (!import.meta.client) return
    try { boatIds.value = JSON.parse(localStorage.getItem(`tv_fav_${uid}`) ?? '[]') as string[] } catch { boatIds.value = [] }
    const db = useNuxtApp().$firestore as Firestore | null | undefined
    if (!db) return
    try {
      const { doc, getDoc } = await import('firebase/firestore')
      const snap = await getDoc(doc(db, 'favorites', uid))
      if (snap.exists()) boatIds.value = (snap.data().boatIds as string[] | undefined) ?? []
    } catch (e) { console.warn('[favorites] Firestore okunamadı', e) }
  }

  return { boatIds, isFavorite, toggleFavorite, loadFavorites }
})
