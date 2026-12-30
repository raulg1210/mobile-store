import { useCallback, useEffect, useState } from 'react'

// Ejecuta una carga asíncrona y expone su estado. `load` debe ser estable.
export function useAsync(load) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({})
  const retry = useCallback(() => setAttempt((current) => current + 1), [])

  useEffect(() => {
    let current = true
    load().then(
      (data) => current && setState({ load, attempt, data }),
      (error) => current && setState({ load, attempt, error }),
    )
    // Si cambia lo que se pide, la respuesta anterior se descarta.
    return () => {
      current = false
    }
  }, [load, attempt])

  // El resultado guardado solo vale si corresponde a la carga y al intento actuales.
  if (state.load !== load || state.attempt !== attempt) return { loading: true, retry }
  return { data: state.data, error: state.error, loading: false, retry }
}
