import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw/http'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppRoutes from '../app/AppRoutes'
import { config } from '../app/config'
import { productDetail } from '../test/fixtures'
import { server } from '../test/server'

const detailUrl = `${config.apiBaseUrl}/api/product/:id`
const serve = (changes) =>
  server.use(http.get(detailUrl, () => HttpResponse.json({ ...productDetail, ...changes })))

const renderDetail = () =>
  render(
    <MemoryRouter initialEntries={[`/product/${productDetail.id}`]}>
      <AppRoutes />
    </MemoryRouter>,
  )

const loaded = () => screen.findByRole('heading', { level: 1, name: /Iconia Talk S/ })
const group = (name) => screen.getByRole('group', { name })
const value = (term) => screen.getByText(term, { selector: 'dt' }).nextElementSibling

describe('detalle de producto', () => {
  it('muestra la imagen y todos los atributos pedidos', async () => {
    renderDetail()
    await loaded()

    expect(screen.getByRole('img', { name: 'Acer Iconia Talk S' })).toHaveAttribute(
      'src',
      productDetail.imgUrl,
    )
    expect(screen.getByText(/^170\s€$/)).toBeInTheDocument()
    expect(value('CPU')).toHaveTextContent('Quad-core 1.3 GHz Cortex-A53')
    expect(value('RAM')).toHaveTextContent('2 GB RAM')
    expect(value('Sistema operativo')).toHaveTextContent('Android 6.0')
    expect(value('Resolución de pantalla')).toHaveTextContent('720 x 1280 pixels')
    expect(value('Batería')).toHaveTextContent('3400 mAh')
    expect(value('Cámara principal')).toHaveTextContent('13 MP, autofocus')
    expect(value('Cámara frontal')).toHaveTextContent('2 MP, 720p')
    expect(value('Dimensiones')).toHaveTextContent('191.7 x 101 x 9.4 mm')
    expect(value('Peso')).toHaveTextContent('260 g')
  })

  it('indica los datos que faltan', async () => {
    serve({ weight: '', cpu: '' })
    renderDetail()
    await loaded()

    expect(value('Peso')).toHaveTextContent('No disponible')
    expect(value('CPU')).toHaveTextContent('No disponible')
  })

  it('preselecciona la única opción y la primera cuando hay varias', async () => {
    renderDetail()
    await loaded()

    expect(within(group('Color')).getByRole('radio', { name: 'Black' })).toBeChecked()
    expect(within(group('Almacenamiento')).getByRole('radio', { name: '16 GB' })).toBeChecked()
  })

  it('permite cambiar de opción', async () => {
    renderDetail()
    await loaded()

    await userEvent.click(screen.getByRole('radio', { name: '32 GB' }))

    expect(screen.getByRole('radio', { name: '32 GB' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '16 GB' })).not.toBeChecked()
  })

  it('nombra una opción que llega sin texto', async () => {
    serve({ options: { ...productDetail.options, storages: [{ code: 2000, name: '' }] } })
    renderDetail()
    await loaded()

    expect(screen.getByRole('radio', { name: 'Sin especificar' })).toBeChecked()
  })

  it('indica que está cargando y permite reintentar si falla', async () => {
    server.use(http.get(detailUrl, () => HttpResponse.json({}, { status: 500 }), { once: true }))
    renderDetail()

    expect(screen.getByRole('status')).toHaveTextContent('Cargando')
    expect(await screen.findByRole('alert')).toHaveTextContent('No se ha podido cargar')
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await loaded()).toBeInTheDocument()
  })
})
