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

  const notify = () => listeners.forEach((listener) => listener())
  const saveItems = (next) => items.write(JSON.stringify(next))
  const addToCount = (amount) => count.write(String(Math.max(0, count.read() + amount)))

  // Aplica un cambio a la línea de esa variante y devuelve la línea anterior.
  function updateLine(product, change) {
    const current = items.read()
    const line = current.find((item) => sameVariant(item, product))
    saveItems(current.map((item) => (item === line ? change(item) : item)).filter(Boolean))
    return line
  }

  // El API devuelve lo añadido en cada petición, así que se suma (ver DECISIONS.md).
  function add(amount, product) {
    addToCount(amount)

    if (product) {
      const line = updateLine(product, (item) => ({ ...item, quantity: item.quantity + amount }))
      if (!line) saveItems([...items.read(), { ...product, quantity: amount }])
    }

    notify()
  }

  // Restar y eliminar solo cambian la cesta del navegador: el API no lo permite.
  function decrease(product) {
    const line = updateLine(product, (item) => ({
      ...item,
      quantity: Math.max(1, item.quantity - 1),
    }))
    if (line?.quantity > 1) addToCount(-1)
    notify()
  }

  function remove(product) {
    const line = updateLine(product, () => null)
    if (line) addToCount(-line.quantity)
    notify()
  }

  // Unidades contadas de las que no se guardó el producto.
  function discardUnknown() {
    const known = items.read().reduce((sum, item) => sum + item.quantity, 0)
    count.write(String(known))
    notify()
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

  return {
    read: count.read,
    readItems: items.read,
    add,
    decrease,
    remove,
    discardUnknown,
    subscribe,
  }
}

export const cartStore = createCartStore()
