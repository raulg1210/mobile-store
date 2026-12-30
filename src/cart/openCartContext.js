import { createContext } from 'react'

// Permite abrir el panel desde cualquier punto sin pasar la función por cada componente.
export const OpenCartContext = createContext(() => {})
