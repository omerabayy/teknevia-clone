import { storeToRefs } from 'pinia'

export function useCart() {
  const store = useCartStore()
  const { items, total, itemCount } = storeToRefs(store)
  return { items, total, itemCount, addItem: store.addItem, removeItem: store.removeItem, updateQuantity: store.updateQuantity, clearCart: store.clearCart }
}
