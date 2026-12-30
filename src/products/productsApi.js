import { config } from '../app/config'
import { ApiError, apiRequest } from '../shared/apiClient'
import { createCache } from '../shared/cache'
import { toProductDetail, toProductSummary } from './normalizeProduct'

const cache = createCache({ ttlMs: config.cacheTtlMs })

// Se guarda la respuesta tal cual llega, y solo si tiene la forma esperada.
function fetchCached(path, isValid) {
  return cache.getOrLoad(path, async () => {
    const data = await apiRequest(path)
    if (!isValid(data)) throw new ApiError('El API devolvió datos inesperados')
    return data
  })
}

export async function getProducts() {
  const data = await fetchCached('/api/product', Array.isArray)
  return data.map(toProductSummary)
}

export async function getProduct(id) {
  const data = await fetchCached(`/api/product/${encodeURIComponent(id)}`, (body) =>
    Boolean(body?.id),
  )
  return toProductDetail(data)
}
