import { storeToRefs } from 'pinia'

export function useAuth() {
  const store = useAuthStore()
  const { currentUser, isAuthenticated, isLoading, error } = storeToRefs(store)
  return { currentUser, isAuthenticated, isLoading, error, login: store.login, register: store.register, logout: store.logout, resetPassword: store.resetPassword }
}
