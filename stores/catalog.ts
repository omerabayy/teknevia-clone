import { defineStore } from 'pinia'
import type { ApiResponse, Banner, Boat, Brand, Campaign, Category, FilterParams, Pagination } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const boats = ref<Boat[]>([])
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const filters = ref<FilterParams>({ page: 1, limit: 12 })
  const isLoading = ref(false)
  const pagination = ref<Pagination>({ page: 1, limit: 12, total: 0, totalPages: 0 })

  const api = <T>(path: string, query?: FilterParams) =>
    $fetch<ApiResponse<T>>(path, { baseURL: useRuntimeConfig().public.apiBase, query })

  // API kapalıyken uygulamanın çökmemesi için hatalar yakalanır
  async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
    try { return await fn() } catch (e) { console.warn('[catalog] API hatası', e); return fallback }
  }

  async function fetchBoats(params: FilterParams = filters.value) {
    isLoading.value = true
    const res = await safe(() => api<Boat[]>('/boats', params), { data: [] as Boat[], total: 0 })
    boats.value = res.data
    pagination.value = { page: res.page ?? 1, limit: res.limit ?? 12, total: res.total ?? 0, totalPages: res.totalPages ?? 0 }
    isLoading.value = false
    return res
  }
  async function fetchCategories() { categories.value = (await safe(() => api<Category[]>('/categories'), { data: [] as Category[] })).data }
  async function fetchBrands() { brands.value = (await safe(() => api<Brand[]>('/brands'), { data: [] as Brand[] })).data }
  async function fetchCampaigns() { campaigns.value = (await safe(() => api<Campaign[]>('/campaigns'), { data: [] as Campaign[] })).data }
  async function fetchBanners() { banners.value = (await safe(() => api<Banner[]>('/banners'), { data: [] as Banner[] })).data }

  function setFilter<K extends keyof FilterParams>(key: K, value: FilterParams[K]) {
    filters.value = { ...filters.value, [key]: value, page: key === 'page' ? (value as number) : 1 }
  }
  function resetFilters() { filters.value = { page: 1, limit: 12 } }

  return { boats, categories, brands, campaigns, banners, filters, isLoading, pagination, fetchBoats, fetchCategories, fetchBrands, fetchCampaigns, fetchBanners, setFilter, resetFilters }
})
