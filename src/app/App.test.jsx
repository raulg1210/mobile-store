import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { productDetail } from '../test/fixtures'
import AppRoutes from './AppRoutes'

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )

const detailPath = `/product/${productDetail.id}`
const productName = `${productDetail.brand} ${productDetail.model}`
const breadcrumbs = () => screen.getByRole('navigation', { name: 'Ruta de navegación' })
const heading = (name) => screen.getByRole('heading', { level: 1, name })

describe('navegación', () => {
  it('muestra el listado en la raíz, con la cesta a cero', () => {
    renderAt('/')

    expect(heading('Productos')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toHaveTextContent('Cesta (0)')
    expect(within(breadcrumbs()).getByText('Inicio')).toHaveAttribute('aria-current', 'page')
  })

  it('muestra en los breadcrumbs el producto y un enlace al inicio', async () => {
    renderAt(detailPath)

    const current = await within(breadcrumbs()).findByText(productName)

    expect(current).toHaveAttribute('aria-current', 'page')
    expect(within(breadcrumbs()).getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/')
  })

  it('usa un texto genérico si el producto no se puede cargar', async () => {
    renderAt('/product/no-existe')

    expect(await within(breadcrumbs()).findByText('Producto')).toBeInTheDocument()
  })

  it('vuelve al listado desde el nombre de la tienda', async () => {
    renderAt(detailPath)

    await userEvent.click(screen.getByRole('link', { name: 'Mobile Store' }))

    expect(heading('Productos')).toBeInTheDocument()
  })

  it('vuelve al listado desde el enlace del detalle', async () => {
    renderAt(detailPath)

    await userEvent.click(screen.getByRole('link', { name: 'Volver al listado' }))

    expect(heading('Productos')).toBeInTheDocument()
  })

  it('lleva al listado desde una dirección que no existe', () => {
    renderAt('/no/existe')

    expect(heading('Productos')).toBeInTheDocument()
  })
})
