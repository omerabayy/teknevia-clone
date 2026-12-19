export default defineNuxtRouteMiddleware(() => {
  if (!useAuthStore().isAuthenticated) return navigateTo('/auth/login')
})
