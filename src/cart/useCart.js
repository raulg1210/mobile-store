import { useSyncExternalStore } from 'react'
import { cartStore } from './cartStore'

export const useCartCount = () => useSyncExternalStore(cartStore.subscribe, cartStore.read)

export const useCartItems = () => useSyncExternalStore(cartStore.subscribe, cartStore.readItems)
