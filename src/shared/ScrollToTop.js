import { useEffect } from 'react'
import { useLocation } from 'react-router'

// En una SPA el desplazamiento se conserva al cambiar de vista; aquí se vuelve arriba.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.scrollTop = 0
  }, [pathname])

  return null
}
