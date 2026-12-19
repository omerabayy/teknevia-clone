// İstemci tarafı Firebase eklentisi (.client.ts => yalnızca tarayıcıda çalışır)
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'
import type { User } from '~/types'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public
  let firebaseApp: FirebaseApp | null = null
  let firebaseAuth: Auth | null = null
  let firestore: Firestore | null = null

  // apiKey yoksa Firebase başlatılmaz; store'lar localStorage tabanlı demo moduna düşer
  if (config.firebaseApiKey) {
    firebaseApp = getApps()[0] ?? initializeApp({
      apiKey: config.firebaseApiKey,
      authDomain: config.firebaseAuthDomain,
      projectId: config.firebaseProjectId,
      storageBucket: config.firebaseStorageBucket,
      messagingSenderId: config.firebaseMessagingSenderId,
      appId: config.firebaseAppId,
    })
    firebaseAuth = getAuth(firebaseApp)
    firestore = getFirestore(firebaseApp)
  }

  const authStore = useAuthStore()
  const cartStore = useCartStore()
  const favoritesStore = useFavoritesStore()

  // Oturumu localStorage'dan geri yükle (CSR korumalı sayfalar için middleware'den önce)
  const saved = localStorage.getItem('tv_user')
  if (saved) {
    try { authStore.setUser(JSON.parse(saved) as User) } catch { localStorage.removeItem('tv_user') }
  }
  cartStore.restore()
  if (authStore.currentUser) void favoritesStore.loadFavorites(authStore.currentUser.uid)

  if (firebaseAuth) {
    onAuthStateChanged(firebaseAuth, (fbUser) => {
      if (fbUser) {
        authStore.setUser({ uid: fbUser.uid, email: fbUser.email ?? '', displayName: fbUser.displayName ?? '', photoURL: fbUser.photoURL ?? undefined })
        void favoritesStore.loadFavorites(fbUser.uid)
      }
    })
  }

  return { provide: { firebaseApp, firebaseAuth, firestore } }
})
