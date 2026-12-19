import type { ApiResponse, Boat, Brand, Campaign, FilterParams, Review } from '~/types'

export interface BoatDetailResponse { data: Boat; brand: Brand | null; campaign: Campaign | null }

const emptyList = (): ApiResponse<Boat[]> => ({ data: [], total: 0, page: 1, totalPages: 0 })

export function useBoatsApi() {
  const baseURL = useRuntimeConfig().public.apiBase
  const get = <T>(path: string, query?: Record<string, unknown>) => $fetch<T>(path, { baseURL, query })
  return { get }
}

export function useBoatList(key: string, params: () => FilterParams, path = '/boats') {
  const { get } = useBoatsApi()
  return useAsyncData(key, async () => {
    try { return await get<ApiResponse<Boat[]>>(path, { ...params() }) } catch { return emptyList() }
  }, { watch: [params], default: emptyList })
}

export function useBoatDetail(slug: () => string) {
  const { get } = useBoatsApi()
  return useAsyncData(`boat-${slug()}`, async () => {
    try { return await get<BoatDetailResponse>(`/boats/${slug()}`) } catch { return null }
  })
}

export function useBoatReviews(id: () => string | undefined) {
  const { get } = useBoatsApi()
  return useAsyncData(`reviews-${id() ?? ''}`, async () => {
    const boatId = id()
    if (!boatId) return [] as Review[]
    try { return (await get<ApiResponse<Review[]>>(`/boats/${boatId}/reviews`, { limit: 50 })).data } catch { return [] as Review[] }
  }, { watch: [id], default: () => [] as Review[] })
}

export function useSimilarBoats(id: () => string | undefined) {
  const { get } = useBoatsApi()
  return useAsyncData(`similar-${id() ?? ''}`, async () => {
    const boatId = id()
    if (!boatId) return [] as Boat[]
    try { return (await get<ApiResponse<Boat[]>>(`/boats/${boatId}/similar`)).data } catch { return [] as Boat[] }
  }, { watch: [id], default: () => [] as Boat[] })
}
