const COUNT_KEY = 'mobile-store:cart:count'
const ITEMS_KEY = 'mobile-store:cart:items'

const toCount = (raw) => {
  const count = Number(raw)
  return Number.isInteger(count) && count > 0 ? count : 0
}

const toItems = (raw) => {
  try {
    const items = JSON.parse(raw)
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}

const sameVariant = (a, b) =>
  a.id === b.id && a.colorCode === b.colorCode && a.storageCode === b.storageCode

// Un valor persistido y sin caducidad. Si no se puede guardar, se mantiene en memoria.
function persisted(key, parse, getStorage) {
  let unsaved = null
  // Se reutiliza el último resultado: React necesita la misma referencia si nada cambia.
  let lastRaw
  let lastValue

  function read() {
    let raw = unsaved
    if (raw === null) {
      try {
        raw = getStorage().getItem(key)
      } catch {
        raw = null
      }
    }
    if (lastValue === undefined || raw !== lastRaw) {
      lastRaw = raw
      lastValue = parse(raw)
    }
    return lastValue
  }

  function write(raw) {
    try {
      getStorage().setItem(key, raw)
      unsaved = null
    } catch {
      unsaved = raw
    }
  }

  return { read, write }
}

// Cesta del navegador: el API solo devuelve un número, así que los productos se guardan aquí.
export function createCartStore({ getStorage = () => localStorage } = {}) {
  const listeners = new Set()
  const count = persisted(COUNT_KEY, toCount, getStorage)
  const items = persisted(ITEMS_KEY, toItems, getStorage)

  // El API devuelve lo añadido en cada petición, así que se suma (ver DECISIONS.md).
  function add(amount, product) {
    count.write(String(count.read() + amount))

    if (product) {
      const current = items.read()
      const exists = current.some((item) => sameVariant(item, product))
      const next = exists
        ? current.map((item) =>
            sameVariant(item, product) ? { ...item, quantity: item.quantity + amount } : item,
          )
        : [...current, { ...product, quantity: amount }]
      items.write(JSON.stringify(next))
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

  return { read: count.read, readItems: items.read, add, subscribe }
}

export const cartStore = createCartStore()
