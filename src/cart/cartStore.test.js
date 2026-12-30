import { describe, expect, it, vi } from 'vitest'
import { createCartStore } from './cartStore'

const KEY = 'mobile-store:cart:count'

describe('contador de la cesta', () => {
  it('empieza en cero y suma', () => {
    const store = createCartStore()

    expect(store.read()).toBe(0)
    store.add(1)
    store.add(2)

    expect(store.read()).toBe(3)
  })

  it('se conserva al recargar la página', () => {
    createCartStore().add(2)

    expect(createCartStore().read()).toBe(2)
  })

  it.each(['abc', '-1', '1.5'])('ignora un valor guardado no válido: %s', (stored) => {
    localStorage.setItem(KEY, stored)

    expect(createCartStore().read()).toBe(0)
  })

  it('sigue contando si no se puede guardar', () => {
    const store = createCartStore({
      getStorage: () => ({
        getItem: () => null,
        setItem: () => {
          throw new Error('QuotaExceededError')
        },
      }),
    })

    store.add(1)
    store.add(1)

    expect(store.read()).toBe(2)
  })

  it('avisa de los cambios, propios y de otra pestaña, hasta que se deja de escuchar', () => {
    const store = createCartStore()
    const listener = vi.fn()
    const unsubscribe = store.subscribe(listener)

    store.add(1)
    window.dispatchEvent(new StorageEvent('storage', { key: KEY }))
    unsubscribe()
    store.add(1)
    window.dispatchEvent(new StorageEvent('storage', { key: KEY }))

    expect(listener).toHaveBeenCalledTimes(2)
  })
})
