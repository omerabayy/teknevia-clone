import { defineStore } from 'pinia'
import type { Auth } from 'firebase/auth'
import type { User } from '~/types'

function getFirebaseAuth(): Auth | null {
  if (import.meta.server) return null
  return (useNuxtApp().$firebaseAuth as Auth | null | undefined) ?? null
}

function errorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? ''
  const map: Record<string, string> = {
    'auth/invalid-credential': 'E-posta veya şifre hatalı.',
    'auth/user-not-found': 'Kullanıcı bulunamadı.',
    'auth/wrong-password': 'Şifre hatalı.',
    'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı.',
    'auth/weak-password': 'Şifre en az 6 karakter olmalı.',
  }
  return map[code] ?? (e instanceof Error ? e.message : 'Beklenmeyen bir hata oluştu.')
}

export const useAuthStore = defineStore('auth', () => {
  const currentUser = ref<User | null>(null)
  const isAuthenticated = computed(() => !!currentUser.value)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  function setUser(user: User | null) {
    currentUser.value = user
    if (import.meta.client) {
      if (user) localStorage.setItem('tv_user', JSON.stringify(user))
      else localStorage.removeItem('tv_user')
    }
  }

  async function run(fn: () => Promise<void>): Promise<boolean> {
    isLoading.value = true
    error.value = null
    try { await fn(); return true } catch (e) { error.value = errorMessage(e); return false } finally { isLoading.value = false }
  }

  async function login(email: string, password: string) {
    return run(async () => {
      const auth = getFirebaseAuth()
      if (auth) {
        const { signInWithEmailAndPassword } = await import('firebase/auth')
        const cred = await signInWithEmailAndPassword(auth, email, password)
        setUser({ uid: cred.user.uid, email: cred.user.email ?? email, displayName: cred.user.displayName ?? email.split('@')[0] ?? '', photoURL: cred.user.photoURL ?? undefined })
      } else {
        // Demo modu: Firebase yapılandırılmadığında yerel oturum
        if (password.length < 6) throw new Error('Şifre en az 6 karakter olmalı.')
        setUser({ uid: `demo-${btoa(email).slice(0, 10)}`, email, displayName: email.split('@')[0] ?? 'Kullanıcı' })
      }
    })
  }

  async function register(email: string, password: string, displayName: string) {
    return run(async () => {
      const auth = getFirebaseAuth()
      if (auth) {
        const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth')
        const cred = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(cred.user, { displayName })
        setUser({ uid: cred.user.uid, email, displayName })
      } else {
        setUser({ uid: `demo-${btoa(email).slice(0, 10)}`, email, displayName })
      }
    })
  }

  async function logout() {
    return run(async () => {
      const auth = getFirebaseAuth()
      if (auth) {
        const { signOut } = await import('firebase/auth')
        await signOut(auth)
      }
      setUser(null)
      useCartStore().clearCart()
    })
  }

  async function resetPassword(email: string) {
    return run(async () => {
      const auth = getFirebaseAuth()
      if (auth) {
        const { sendPasswordResetEmail } = await import('firebase/auth')
        await sendPasswordResetEmail(auth, email)
      }
    })
  }

  return { currentUser, isAuthenticated, isLoading, error, login, register, logout, resetPassword, setUser }
})
