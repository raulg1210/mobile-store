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

  const phone = { id: 'a', storageCode: 1, colorCode: 2, brand: 'Acer', model: 'Z6', price: 100 }

  it('empieza sin productos', () => {
    expect(createCartStore().readItems()).toEqual([])
  })

  it('agrupa el mismo producto y separa otras variantes', () => {
    const store = createCartStore()

    store.add(1, phone)
    store.add(1, phone)
    store.add(1, { ...phone, colorCode: 3 })

    expect(store.readItems()).toMatchObject([
      { colorCode: 2, quantity: 2 },
      { colorCode: 3, quantity: 1 },
    ])
    expect(store.read()).toBe(3)
  })

  it('conserva los productos al recargar', () => {
    createCartStore().add(1, phone)

    expect(createCartStore().readItems()).toEqual([{ ...phone, quantity: 1 }])
  })

  it('devuelve la misma lista mientras no cambia', () => {
    const store = createCartStore()
    store.add(1, phone)

    expect(store.readItems()).toBe(store.readItems())
  })

  it.each(['no es json', '{}', 'null'])('ignora una lista estropeada: %s', (stored) => {
    localStorage.setItem('mobile-store:cart:items', stored)

    expect(createCartStore().readItems()).toEqual([])
  })

  const withTwo = () => {
    const store = createCartStore()
    store.add(2, phone)
    store.add(1, { ...phone, colorCode: 3 })
    return store
  }

  it('resta unidades sin dejar una línea por debajo de una', () => {
    const store = withTwo()

    store.decrease(phone)
    store.decrease(phone)

    expect(store.readItems()[0]).toMatchObject({ quantity: 1 })
    expect(store.read()).toBe(2)
  })

  it('elimina una línea entera y descuenta sus unidades', () => {
    const store = withTwo()

    store.remove(phone)

    expect(store.readItems()).toMatchObject([{ colorCode: 3 }])
    expect(store.read()).toBe(1)
  })

  it('descarta las unidades sin detalle', () => {
    localStorage.setItem(KEY, '2')
    const store = createCartStore()
    store.add(1, phone)

    store.discardUnknown()

    expect(store.read()).toBe(1)
  })
})
