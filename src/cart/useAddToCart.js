import { useState } from 'react'
import { addToCart } from './cartApi'
import { cartStore } from './cartStore'

// status: 'idle' | 'adding' | 'added' | 'error'
export function useAddToCart() {
  const [status, setStatus] = useState('idle')

  async function add(selection) {
    setStatus('adding')
    try {
      cartStore.add(await addToCart(selection))
      setStatus('added')
    } catch {
      setStatus('error')
    }
  }

  return { add, status }
}
