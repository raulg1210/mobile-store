import { useEffect, useState } from 'react'

// Ejecuta una carga asíncrona y expone su estado. `load` debe ser estable (useCallback).
export function useAsync(load) {
  const [state, setState] = useState({})

  useEffect(() => {
    let current = true
    load().then(
      (data) => current && setState({ load, data }),
      (error) => current && setState({ load, error }),
    )
    // Si cambia lo que se pide, la respuesta anterior se descarta.
    return () => {
      current = false
    }
  }, [load])

  // El resultado guardado solo vale si corresponde a la carga actual.
  if (state.load !== load) return { loading: true }
  const { data, error } = state
  return error ? { error, loading: false } : { data, loading: false }
}
