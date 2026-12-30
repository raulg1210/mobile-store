import { http, HttpResponse } from 'msw/http'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { config } from '../app/config'
import { productDetail } from '../test/fixtures'
import { server } from '../test/server'
import { getProduct, getProducts } from './productsApi'

let requests
const count = ({ request }) => requests.push(new URL(request.url).pathname)

beforeEach(() => {
  requests = []
  server.events.on('request:start', count)
})

afterEach(() => {
  server.events.removeListener('request:start', count)
  vi.useRealTimers()
})

describe('productos', () => {
  it('pide el listado una vez por hora', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })

    await getProducts()
    vi.advanceTimersByTime(config.cacheTtlMs - 1)
    await getProducts()
    expect(requests).toHaveLength(1)

    vi.advanceTimersByTime(1)
    await getProducts()
    expect(requests).toHaveLength(2)
  })

  it('devuelve los datos ya limpios', async () => {
    const [first] = await getProducts()

    expect(first.price).toBe(170)
  })

  it('guarda cada detalle por separado', async () => {
    await getProducts()
    await getProduct(productDetail.id)
    await getProduct(productDetail.id)

    expect(requests).toEqual(['/api/product', `/api/product/${productDetail.id}`])
  })

  it('falla con un producto que no existe', async () => {
    await expect(getProduct('no-existe')).rejects.toMatchObject({ status: 500 })
  })

  it('no guarda una respuesta con una forma inesperada', async () => {
    server.use(
      http.get(`${config.apiBaseUrl}/api/product`, () => HttpResponse.json({ error: 'x' }), {
        once: true,
      }),
    )

    await expect(getProducts()).rejects.toThrow()
    await expect(getProducts()).resolves.toHaveLength(2)
  })
})
