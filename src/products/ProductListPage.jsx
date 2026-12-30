import { useSearchParams } from 'react-router'
import { useAsync } from '../shared/useAsync'
import { filterProducts } from './filterProducts'
import ProductCard from './ProductCard'
import { getProducts } from './productsApi'
import SearchInput from './SearchInput'

export default function ProductListPage() {
  const { data: products, error, loading, retry } = useAsync(getProducts)
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  // Se reemplaza la entrada del historial para que «atrás» no recorra letra a letra.
  const setQuery = (value) => setSearchParams(value ? { q: value } : {}, { replace: true })

  function renderContent() {
    if (loading) return <p role="status">Cargando productos…</p>

    if (error) {
      return (
        <div role="alert">
          <p>No se han podido cargar los productos.</p>
          <button
            type="button"
            onClick={retry}
            className="mt-3 border border-black px-6 py-2 uppercase"
          >
            Reintentar
          </button>
        </div>
      )
    }

    const found = filterProducts(products, query)
    if (found.length === 0) return <p role="status">No hay productos que coincidan.</p>

    return (
      <ul
        aria-label="Productos"
        className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {found.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="uppercase">Productos</h1>
        <SearchInput value={query} onChange={setQuery} />
      </div>
      {renderContent()}
    </>
  )
}
