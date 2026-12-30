import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { config } from '../app/config'
import { productDetail } from '../test/fixtures'
import { server } from '../test/server'

const cartUrl = `${config.apiBaseUrl}/api/cart`
let sent

const renderDetail = async () => {
  const view = render(
    <MemoryRouter initialEntries={[`/product/${productDetail.id}`]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  await screen.findByRole('button', { name: 'Añadir' })
  return view
}

const add = () => userEvent.click(screen.getByRole('button', { name: 'Añadir' }))
const header = () => screen.getByRole('banner')

beforeEach(() => {
  sent = []
  server.use(
    http.post(cartUrl, async ({ request }) => {
      sent.push(await request.json())
      return HttpResponse.json({ count: 1 })
    }),
  )
})

describe('añadir a la cesta', () => {
  it('envía el producto con los códigos elegidos', async () => {
    await renderDetail()

    await userEvent.click(screen.getByRole('radio', { name: '32 GB' }))
    await add()

    expect(await screen.findByText('Añadido a la cesta')).toBeInTheDocument()
    expect(sent).toEqual([{ id: productDetail.id, colorCode: 1000, storageCode: 2001 }])
  })

  it('suma cada respuesta en la cabecera y lo conserva al recargar', async () => {
    const view = await renderDetail()

    await add()
    await screen.findByText('Añadido a la cesta')
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    await add()
    expect(await screen.findByText('Cesta (2)')).toBeInTheDocument()

    view.unmount()
    await renderDetail()

    expect(header()).toHaveTextContent('Cesta (2)')
  })

  it.each([
    ['el API falla', () => HttpResponse.json({}, { status: 500 })],
    ['la respuesta no trae el contador', () => HttpResponse.json({})],
  ])('avisa y no cambia el contador si %s', async (_, respond) => {
    server.use(http.post(cartUrl, respond))
    await renderDetail()

    await add()

    expect(await screen.findByRole('alert')).toHaveTextContent('No se ha podido añadir')
    expect(header()).toHaveTextContent('Cesta (0)')
  })

  it('no permite añadir dos veces mientras espera', async () => {
    let release
    server.use(
      http.post(cartUrl, async () => {
        await new Promise((resolve) => (release = resolve))
        return HttpResponse.json({ count: 1 })
      }),
    )
    await renderDetail()

    await add()

    const button = screen.getByRole('button', { name: 'Añadiendo…' })
    expect(button).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(button)
    await vi.waitFor(() => expect(release).toBeDefined())
    release()
    // El segundo clic no envió otra petición.
    expect(await screen.findByText('Cesta (1)')).toBeInTheDocument()
  })
})
