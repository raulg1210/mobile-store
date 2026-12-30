import { useSearchParams } from 'react-router'
import { ALL, config, toPageSize } from '../app/config'
import LoadError from '../shared/LoadError'
import { useAsync } from '../shared/useAsync'
import { filterProducts } from './filterProducts'
import PageSizeSelector from './PageSizeSelector'
import PaginationControls from './PaginationControls'
import { paginate } from './pagination'
import ProductCard from './ProductCard'
import { getProducts } from './productsApi'
import SearchInput from './SearchInput'

export default function ProductListPage() {
  const { data: products, error, loading, retry } = useAsync(getProducts)
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''

  const requestedSize = toPageSize(searchParams.get('ver'))
  const size = config.pageSizeOptions.includes(requestedSize) ? requestedSize : config.pageSize

  // La búsqueda, la cantidad y la página viven en la dirección.
  function updateParams(changes, options) {
    const next = new URLSearchParams(searchParams)
    for (const [name, value] of Object.entries(changes)) {
      if (value) next.set(name, value)
      else next.delete(name)
    }
    setSearchParams(next, options)
  }

  // Se reemplaza la entrada del historial para que «atrás» no recorra letra a letra.
  const setQuery = (value) => updateParams({ q: value, page: null }, { replace: true })
  const setSize = (value) => updateParams({ ver: value === Infinity ? ALL : value, page: null })

  function setPage(page) {
    updateParams({ page: page > 1 ? page : null })
    document.documentElement.scrollTop = 0
  }

  function renderContent() {
    if (loading) return <p role="status">Cargando productos…</p>

    if (error) {
      return <LoadError message="No se han podido cargar los productos." onRetry={retry} />
    }

    const found = filterProducts(products, query)
    if (found.length === 0) return <p role="status">No hay productos que coincidan.</p>

    const { items, page, pageCount } = paginate(found, searchParams.get('page'), size)

    return (
      <>
        <ul
          aria-label="Productos"
          className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <PaginationControls page={page} pageCount={pageCount} onPage={setPage} />
      </>
    )
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="uppercase">Productos</h1>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <PageSizeSelector options={config.pageSizeOptions} value={size} onChange={setSize} />
          <SearchInput value={query} onChange={setQuery} />
        </div>
      </div>
      {renderContent()}
    </>
  )
}
