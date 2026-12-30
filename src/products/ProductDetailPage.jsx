import { Link, useParams } from 'react-router'
import LoadError from '../shared/LoadError'
import { useListPath } from '../shared/useListPath'
import ProductActions from './ProductActions'
import ProductDescription from './ProductDescription'
import { useProduct } from './useProduct'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data: product, error, loading, retry } = useProduct(id)
  const listPath = useListPath()

  function renderContent() {
    if (loading) return <p role="status">Cargando producto…</p>
    if (error) return <LoadError message="No se ha podido cargar el producto." onRetry={retry} />

    return (
      <div className="grid gap-10 md:grid-cols-2">
        <img
          src={product.imgUrl}
          alt={`${product.brand} ${product.model}`}
          className="mx-auto max-h-[70vh] w-full max-w-sm object-contain"
        />
        <div className="max-w-md">
          <ProductDescription product={product} />
          {/* La clave reinicia la selección al cambiar de producto. */}
          <ProductActions key={product.id} product={product} />
        </div>
      </div>
    )
  }

  return (
    <>
      <Link to={listPath} className="uppercase underline underline-offset-4">
        Volver al listado
      </Link>
      <div className="mt-8">{renderContent()}</div>
    </>
  )
}
