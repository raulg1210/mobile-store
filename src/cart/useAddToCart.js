import { useState } from 'react'
import { addToCart } from './cartApi'
import { cartStore } from './cartStore'

// status: 'idle' | 'adding' | 'error'
export function useAddToCart(onAdded = () => {}) {
  const [status, setStatus] = useState('idle')

  async function add(product) {
    setStatus('adding')
    try {
      cartStore.add(await addToCart(product), product)
      setStatus('idle')
      onAdded()
    } catch {
      setStatus('error')
    }
  }

  return { add, status }
}
