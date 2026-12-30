const PREFIX = 'mobile-store:cache:'

// Caché con caducidad. El almacenamiento es opcional: si falla, se pide el dato a su origen.
export function createCache({ ttlMs, getStorage = () => localStorage, now = () => Date.now() }) {
  const pending = new Map()

  function read(key) {
    try {
      const entry = JSON.parse(getStorage().getItem(PREFIX + key))
      const age = now() - entry.savedAt
      // Una edad negativa indica que el reloj ha cambiado: tampoco es de fiar.
      return age >= 0 && age < ttlMs ? entry : null
    } catch {
      return null
    }
  }

  function write(key, value) {
    try {
      getStorage().setItem(PREFIX + key, JSON.stringify({ savedAt: now(), value }))
    } catch {
      // Sin espacio o bloqueado: la aplicación sigue funcionando sin caché.
    }
  }

  function getOrLoad(key, load) {
    const entry = read(key)
    if (entry) return Promise.resolve(entry.value)

    // Las llamadas simultáneas a la misma clave comparten la petición.
    if (!pending.has(key)) {
      const request = load()
        .then((value) => {
          write(key, value)
          return value
        })
        .finally(() => pending.delete(key))
      pending.set(key, request)
    }
    return pending.get(key)
  }

  return { getOrLoad }
}
