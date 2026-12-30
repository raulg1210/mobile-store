import { Link } from 'react-router'
import { useListPath } from '../shared/useListPath'

export default function ProductDetailPage() {
  const listPath = useListPath()

  return (
    <>
      <Link to={listPath} className="uppercase underline underline-offset-4">
        Volver al listado
      </Link>
      <h1 className="mt-6 uppercase">Detalle de producto</h1>
    </>
  )
}
