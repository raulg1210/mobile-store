import { ApiError, apiRequest } from '../shared/apiClient'

export async function addToCart({ id, colorCode, storageCode }) {
  const body = await apiRequest('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, colorCode, storageCode }),
  })
  if (!Number.isInteger(body?.count) || body.count < 0) {
    throw new ApiError('El API devolvió datos inesperados')
  }
  return body.count
}
