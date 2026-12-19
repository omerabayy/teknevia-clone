import type { Address, Order } from '~/types'

// Demo amaçlı yerel kalıcılık (Firebase yapılandırılmamışsa sipariş/adres verisi tarayıcıda tutulur)
function read<T>(key: string, fallback: T): T {
  if (!import.meta.client) return fallback
  try { return (JSON.parse(localStorage.getItem(key) ?? 'null') as T | null) ?? fallback } catch { return fallback }
}
const write = (key: string, value: unknown) => { if (import.meta.client) localStorage.setItem(key, JSON.stringify(value)) }

export const loadOrders = (uid: string) => read<Order[]>(`tv_orders_${uid}`, [])
export const saveOrders = (uid: string, orders: Order[]) => write(`tv_orders_${uid}`, orders)
export const loadAddresses = (uid: string) => read<Address[]>(`tv_addresses_${uid}`, [])
export const saveAddresses = (uid: string, list: Address[]) => write(`tv_addresses_${uid}`, list)
export const orderStatusLabel: Record<Order['status'], string> = { pending: 'Beklemede', confirmed: 'Onaylandı', cancelled: 'İptal Edildi' }
export const orderStatusVariant: Record<Order['status'], 'orange' | 'green' | 'red'> = { pending: 'orange', confirmed: 'green', cancelled: 'red' }
