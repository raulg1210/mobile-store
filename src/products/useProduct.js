import { useCallback } from 'react'
import { useAsync } from '../shared/useAsync'
import { getProduct } from './productsApi'

export function useProduct(id) {
  const load = useCallback(() => getProduct(id), [id])
  return useAsync(load)
}
