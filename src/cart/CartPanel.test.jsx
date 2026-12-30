import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { productDetail } from '../test/fixtures'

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
    expect(panel()).toHaveTextContent(/Total\s*170\s€/)
  })

  it('agrupa las unidades y calcula el total', async () => {
    await renderDetail()

    await add()
    await click('Cerrar')
    await add()

    expect(within(panel()).getAllByRole('listitem')).toHaveLength(1)
    expect(panel()).toHaveTextContent('Cantidad: 2')
    expect(panel()).toHaveTextContent(/Total\s*340\s€/)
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
})
