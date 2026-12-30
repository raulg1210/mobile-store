import { BrowserRouter } from 'react-router'
import AppRoutes from './AppRoutes'

export default function App() {
  // Sin transiciones: la búsqueda vive en la dirección y con ellas el cursor salta al final.
  return (
    <BrowserRouter useTransitions={false}>
      <AppRoutes />
    </BrowserRouter>
  )
}
