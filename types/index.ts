// Projenin tüm paylaşılan TypeScript tipleri

export type PriceUnit = 'per_hour' | 'per_day' | 'per_person'

export interface Boat {
  id: string
  name: string
  slug: string
  categoryId: string
  brandId: string
  location: string
  price: number
  priceUnit: PriceUnit
  capacity: number
  cabins?: number
  rating: number
  reviewCount: number
  images: string[]
  description: string
  features: string[]
  isInstantBookable: boolean
  isFeatured: boolean
  campaignId?: string
  tourDuration?: string
  length?: number
  year?: number
}

export interface Category { id: string; name: string; slug: string; image: string; boatCount: number; description?: string }
export interface Brand { id: string; name: string; slug: string; logo: string; description: string; boatCount: number; rating: number; location?: string }
export interface Campaign { id: string; name: string; slug: string; discount: number; image: string; endsAt: string; description?: string }
export interface Banner { id: string; title: string; subtitle: string; image: string; ctaText: string; ctaLink: string }

export interface Tour {
  id: string
  slug: string
  name: string
  location: string
  duration: string
  price: number
  priceUnit: 'per_person'
  rating: number
  reviewCount: number
  images: string[]
  description: string
  isInstantBookable: boolean
}

export interface CartItem { boatId: string; name: string; price: number; quantity: number; image: string; date?: string; priceUnit?: PriceUnit; location?: string }

export type OrderStatus = 'pending' | 'confirmed' | 'cancelled'
export interface Order { id: string; userId: string; items: CartItem[]; total: number; status: OrderStatus; createdAt: string; address: Address; paymentMethod?: string }

export interface User { uid: string; email: string; displayName: string; photoURL?: string; phone?: string }

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  fullAddress: string
  isDefault: boolean
}

export interface Review { id: string; boatId: string; userId: string; userName: string; rating: number; comment: string; createdAt: string; boatName?: string }

export interface ApiResponse<T> { data: T; total?: number; page?: number; limit?: number; totalPages?: number }
export interface Pagination { page: number; limit: number; total: number; totalPages: number }

export interface FilterParams {
  category?: string
  brand?: string
  location?: string
  minPrice?: number
  maxPrice?: number
  capacity?: number
  sort?: string
  page?: number
  limit?: number
  q?: string
}

export interface SortOption { label: string; value: string }
export interface SelectOption { label: string; value: string | number }
export interface BreadcrumbItem { label: string; to?: string }

export type ToastType = 'success' | 'error' | 'warning' | 'info'
export interface Toast { id: string; type: ToastType; message: string; duration?: number }

export interface Suggestion { type: 'boat' | 'category' | 'location' | 'brand'; label: string; to: string }

export type ValidationRule = (value: string) => string | true
