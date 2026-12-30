const KEY = 'mobile-store:cart:count'

// Contador persistido y sin caducidad. Si no se puede guardar, se mantiene en memoria.
export function createCartStore({ getStorage = () => localStorage } = {}) {
  const listeners = new Set()
  let unsaved = null

  function read() {
    if (unsaved !== null) return unsaved
    try {
      const count = Number(getStorage().getItem(KEY))
      return Number.isInteger(count) && count > 0 ? count : 0
    } catch {
      return 0
    }
  }

  // El API devuelve lo añadido en cada petición, así que se suma (ver DECISIONS.md).
  function add(amount) {
    const total = read() + amount
    try {
      getStorage().setItem(KEY, String(total))
      unsaved = null
    } catch {
      unsaved = total
    }
    listeners.forEach((listener) => listener())
  }

  // También escucha los cambios hechos desde otras pestañas.
  function subscribe(listener) {
    listeners.add(listener)
    window.addEventListener('storage', listener)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', listener)
    }
  }

  return { read, add, subscribe }
}

export const cartStore = createCartStore()
