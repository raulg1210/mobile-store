import { useMatch } from 'react-router'
import { useProduct } from '../products/useProduct'
import Breadcrumbs from '../shared/Breadcrumbs'
import { useListPath } from '../shared/useListPath'

const HOME = { label: 'Inicio', to: '/' }

function ProductBreadcrumbs({ id }) {
  const { data: product } = useProduct(id)
  const label = product ? `${product.brand} ${product.model}` : 'Producto'

  const home = { ...HOME, to: useListPath() }

  return <Breadcrumbs items={[home, { label }]} />
}

export default function AppBreadcrumbs() {
  const match = useMatch('/product/:id')

  return match ? <ProductBreadcrumbs id={match.params.id} /> : <Breadcrumbs items={[HOME]} />
}
