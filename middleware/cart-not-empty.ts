export default defineNuxtRouteMiddleware(() => {
  if (useCartStore().items.length === 0) return navigateTo('/cart')
})
