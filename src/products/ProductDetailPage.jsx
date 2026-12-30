import { Link } from 'react-router'

export default function ProductDetailPage() {
  return (
    <>
      <Link to="/" className="uppercase underline underline-offset-4">
        Volver al listado
      </Link>
      <h1 className="mt-6 uppercase">Detalle de producto</h1>
    </>
  )
}
