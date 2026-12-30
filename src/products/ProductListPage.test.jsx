import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { config } from '../app/config'
import { server } from '../test/server'

const renderAt = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )

const cards = () => within(screen.getByRole('list', { name: 'Productos' })).getAllByRole('listitem')
const loaded = () => screen.findByRole('list', { name: 'Productos' })
const search = () => screen.getByRole('searchbox', { name: 'Buscar por marca o modelo' })

describe('listado de productos', () => {
  it('muestra cada producto con marca, modelo, precio y enlace al detalle', async () => {
    renderAt()
    await loaded()

    const [first, second] = cards()

    expect(cards()).toHaveLength(2)
    expect(first).toHaveTextContent('Acer')
    expect(first).toHaveTextContent('Iconia Talk S')
    expect(first).toHaveTextContent(/170\s€/)
    expect(within(first).getByRole('link')).toHaveAttribute(
      'href',
      '/product/ZmGrkLRPXOTpxsU4jjAcv',
    )
    expect(second).toHaveTextContent('Precio no disponible')
  })

  it('filtra mientras se escribe', async () => {
    renderAt()
    await loaded()

    await userEvent.type(search(), 'liquid acer')

    expect(cards()).toHaveLength(1)
    expect(cards()[0]).toHaveTextContent('Liquid Z6')
  })

  it('avisa si no hay resultados', async () => {
    renderAt()
    await loaded()

    await userEvent.type(search(), 'nokia')

    expect(screen.getByRole('status')).toHaveTextContent('No hay productos')
    expect(screen.queryByRole('list', { name: 'Productos' })).not.toBeInTheDocument()
  })

  it('toma la búsqueda de la dirección', async () => {
    renderAt('/?q=liquid')
    await loaded()

    expect(search()).toHaveValue('liquid')
    expect(cards()).toHaveLength(1)
  })

  it.each([
    ['link', 'Volver al listado'],
    ['link', 'Inicio'],
  ])('conserva la búsqueda al volver del detalle por %s «%s»', async (role, name) => {
    renderAt()
    await loaded()
    await userEvent.type(search(), 'iconia')

    await userEvent.click(within(cards()[0]).getByRole('link'))
    await userEvent.click(screen.getByRole(role, { name }))

    await loaded()
    expect(search()).toHaveValue('iconia')
  })

  it('permite reintentar si el API falla', async () => {
    server.use(
      http.get(`${config.apiBaseUrl}/api/product`, () => HttpResponse.json({}, { status: 500 }), {
        once: true,
      }),
    )
    renderAt()

    expect(await screen.findByRole('alert')).toHaveTextContent('No se han podido cargar')
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

    await loaded()
    expect(cards()).toHaveLength(2)
  })

  it('indica que está cargando', () => {
    renderAt()

    expect(screen.getByRole('status')).toHaveTextContent('Cargando')
  })
})
