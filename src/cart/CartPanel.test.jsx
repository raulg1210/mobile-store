import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { config } from '../app/config'
import { productDetail } from '../test/fixtures'
import { server } from '../test/server'

const renderDetail = async () => {
  render(
    <MemoryRouter initialEntries={[`/product/${productDetail.id}`]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  await screen.findByRole('button', { name: 'Añadir' })
}

const panel = () => screen.getByRole('dialog')
const click = (name) => userEvent.click(screen.getByRole('button', { name }))
const add = async () => {
  await click('Añadir')
  await screen.findByRole('dialog')
}

describe('panel de la cesta', () => {
  it('se abre al añadir y muestra lo añadido', async () => {
    await renderDetail()

    await add()

    expect(panel()).toHaveAccessibleName('Añadido a la cesta')
    expect(panel()).toHaveTextContent('Acer Iconia Talk S')
    expect(panel()).toHaveTextContent('16 GB · Black')
    expect(panel()).toHaveTextContent(/Subtotal\s*170\s€/)
  })

  it('agrupa las unidades y calcula el total', async () => {
    await renderDetail()

    await add()
    await click('Cerrar')
    await add()

    expect(within(panel()).getAllByRole('listitem')).toHaveLength(1)
    expect(within(panel()).getByText('2')).toBeInTheDocument()
    expect(panel()).toHaveTextContent(/Subtotal\s*340\s€/)
  })

  it('se abre desde la cabecera y se cierra', async () => {
    await renderDetail()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await click('Cesta (0)')
    expect(panel()).toHaveAccessibleName('Cesta')
    expect(panel()).toHaveTextContent('La cesta está vacía')

    await click('Cerrar')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('avisa de las unidades que no tienen detalle guardado', async () => {
    localStorage.setItem('mobile-store:cart:count', '2')
    await renderDetail()

    await click('Cesta (2)')

    expect(panel()).toHaveTextContent('2 unidades añadidas antes no tienen detalle guardado')
  })

  const name = 'Acer Iconia Talk S'

  it('suma y resta unidades, reajustando el subtotal y la cabecera', async () => {
    await renderDetail()
    await add()
    expect(screen.getByRole('button', { name: `Restar una unidad de ${name}` })).toBeDisabled()

    await click(`Sumar una unidad de ${name}`)

    expect(await screen.findByText('Cesta (2)')).toBeInTheDocument()
    expect(panel()).toHaveTextContent(/Subtotal\s*340\s€/)

    await click(`Restar una unidad de ${name}`)

    expect(screen.getByText('Cesta (1)')).toBeInTheDocument()
    expect(panel()).toHaveTextContent(/Subtotal\s*170\s€/)
  })

  it('elimina un producto', async () => {
    await renderDetail()
    await add()

    await click(`Eliminar ${name}`)

    expect(panel()).toHaveTextContent('La cesta está vacía')
    expect(screen.getByText('Cesta (0)')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cerrar' })).toHaveFocus()
  })

  it('avisa si no puede sumar y no cambia la cantidad', async () => {
    await renderDetail()
    await add()
    server.use(http.post(`${config.apiBaseUrl}/api/cart`, () => HttpResponse.error()))

    await click(`Sumar una unidad de ${name}`)

    expect(await within(panel()).findByRole('alert')).toHaveTextContent('No se ha podido añadir')
    expect(screen.getByText('Cesta (1)')).toBeInTheDocument()
  })

  it('permite descartar las unidades sin detalle', async () => {
    localStorage.setItem('mobile-store:cart:count', '2')
    await renderDetail()
    await click('Cesta (2)')

    await click('Descartar')

    expect(screen.getByText('Cesta (0)')).toBeInTheDocument()
  })
})
