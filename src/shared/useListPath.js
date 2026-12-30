import { useLocation } from 'react-router'

// Dirección del listado conservando la búsqueda con la que se entró al detalle.
export function useListPath() {
  const { state } = useLocation()
  return `/${state?.listSearch ?? ''}`
}
