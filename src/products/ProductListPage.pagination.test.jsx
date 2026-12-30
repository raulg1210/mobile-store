import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { config } from '../app/config'
import { server } from '../test/server'

const many = Array.from({ length: 60 }, (_, index) => ({
  id: `p${index + 1}`,
  brand: index < 40 ? 'Acer' : 'Nokia',
  model: `Modelo ${index + 1}`,
  price: '100',
  imgUrl: '',
}))

const renderAt = async (path = '/') => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  await screen.findByRole('list', { name: 'Productos' })
}

const cards = () => within(screen.getByRole('list', { name: 'Productos' })).getAllByRole('listitem')
const click = (name) => userEvent.click(screen.getByRole('button', { name }))

beforeEach(() => {
  server.use(http.get(`${config.apiBaseUrl}/api/product`, () => HttpResponse.json(many)))
})

describe('paginación del listado', () => {
  it('muestra todos los productos por defecto, sin controles de página', async () => {
    await renderAt()

    expect(cards()).toHaveLength(60)
    expect(screen.queryByRole('navigation', { name: 'Paginación' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ver todos' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('permite volver a ver todos', async () => {
    await renderAt('/?ver=12&page=2')

    await click('Ver todos')

    expect(cards()).toHaveLength(60)
  })

  it('pagina y avanza de página', async () => {
    await renderAt('/?ver=24')
    expect(cards()).toHaveLength(24)

    await click('Siguiente')

    expect(cards()[0]).toHaveTextContent('Modelo 25')
    expect(screen.getByText('Página 2 de 3')).toBeInTheDocument()
  })

  it('no permite salir de los límites', async () => {
    await renderAt('/?ver=24')
    expect(screen.getByRole('button', { name: 'Anterior' })).toBeDisabled()

    await click('Siguiente')
    await click('Siguiente')

    expect(screen.getByRole('button', { name: 'Siguiente' })).toBeDisabled()
  })

  it('permite elegir cuántos ver y vuelve a la primera página', async () => {
    await renderAt('/?ver=24&page=2')

    await click('Ver 48 por página')

    expect(cards()).toHaveLength(48)
    expect(screen.getByText('Página 1 de 2')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ver 48 por página' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('ignora una cantidad que no está entre las permitidas', async () => {
    await renderAt('/?ver=1000')

    expect(cards()).toHaveLength(60)
  })

  it('busca en todos los productos y vuelve a la primera página', async () => {
    await renderAt('/?page=2&ver=12')

    await userEvent.type(screen.getByRole('searchbox'), 'nokia')

    expect(cards()).toHaveLength(12)
    expect(screen.getByText('Página 1 de 2')).toBeInTheDocument()
  })

  it('conserva la página al volver del detalle', async () => {
    await renderAt('/?ver=24&page=3')

    await userEvent.click(within(cards()[0]).getByRole('link'))
    await userEvent.click(screen.getByRole('link', { name: 'Volver al listado' }))

    expect(await screen.findByText('Página 3 de 3')).toBeInTheDocument()
  })
})
